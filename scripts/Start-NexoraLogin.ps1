#requires -Version 5.1
[CmdletBinding()]
param(
    [switch]$Build,
    [ValidateRange(1,65535)][int]$PgPort = 5432
)
$ErrorActionPreference = 'Stop'
$project = Split-Path -Parent $PSScriptRoot
$node = (Get-Command node.exe -CommandType Application).Source
$npm = (Get-Command npm.cmd -CommandType Application).Source
# Enumerate TCP connections so a free target port is not treated as a CIM error.
function Assert-WebsitePortFree {
    if (Get-NetTCPConnection | Where-Object { $_.State -eq 'Listen' -and $_.LocalPort -eq 3195 }) {
        throw 'Port 3195 is in use. No process was stopped. Close only your known Nexora instance.'
    }
}
Assert-WebsitePortFree
if (-not (Test-Path -LiteralPath (Join-Path $project 'node_modules\postgres\package.json') -PathType Leaf) -or
    -not (Test-Path -LiteralPath (Join-Path $project 'node_modules\next\package.json') -PathType Leaf)) {
    throw 'Expected PostgreSQL and Next.js dependencies are not installed in the project.'
}
if (-not $Build -and -not (Test-Path -LiteralPath (Join-Path $project '.next\BUILD_ID') -PathType Leaf)) {
    throw 'Production build not found. Run this launcher with -Build.'
}
$previousUrl = [Environment]::GetEnvironmentVariable('NEXORA_DATABASE_URL', 'Process')
Push-Location -LiteralPath $project
try {
    # Nexora DPAPI v3: CurrentUser, scoped by account and port
    $dir = Join-Path $project '.nexora-private'
    $cache = Join-Path $dir ("login-" + [Security.Principal.WindowsIdentity]::GetCurrent().User.Value + "-$PgPort.dpapi")
    $cached = Test-Path -LiteralPath $cache -PathType Leaf
    if ($cached) { $password = ConvertTo-SecureString (Get-Content -Raw -LiteralPath $cache).Trim() } else {
    $password = Read-Host 'PostgreSQL password for nexora_beauty_app (not postgres or the website account)' -AsSecureString
    }
    try {
        if ($password.Length -eq 0) { throw 'Password is empty.' }
        if (-not $cached) { $sealed = ConvertFrom-SecureString $password }
        $ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($password)
        try {
            $encoded = [Uri]::EscapeDataString([Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr))
            $runtimeUrl = "postgresql://nexora_beauty_app:${encoded}@127.0.0.1:${PgPort}/nexora_beauty_salon"
        }
        finally {
            [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr)
            Remove-Variable encoded -ErrorAction SilentlyContinue
        }
    }
    finally { $password.Dispose() }

    $env:NEXORA_DATABASE_URL = $runtimeUrl
    & $node (Join-Path $PSScriptRoot 'nexora-check-login-db.mjs')
    if ($LASTEXITCODE -ne 0) { throw 'Site not started: PostgreSQL preflight failed. If your password changed, delete your .nexora-private/login-*.dpapi file and retry.' }
    if (-not $cached) {
        [IO.Directory]::CreateDirectory($dir) | Out-Null
        [IO.File]::WriteAllText((Join-Path $dir '.gitignore'), "*
")
        [IO.File]::WriteAllText($cache, $sealed)
        Remove-Variable sealed
    }
    if ($Build) {
        Remove-Item Env:\NEXORA_DATABASE_URL -ErrorAction SilentlyContinue
        & $npm run build
        if ($LASTEXITCODE -ne 0) { throw 'Build failed. Site was not started.' }
    }
    Assert-WebsitePortFree
    $env:NEXORA_DATABASE_URL = $runtimeUrl
    Remove-Variable runtimeUrl
    Write-Host 'Login: http://127.0.0.1:3195/customer/login.html (open after Ready)'
    & $npm run start -- --hostname 127.0.0.1 --port 3195
    if ($LASTEXITCODE -ne 0) { throw 'Nexora startup failed.' }
}
finally {
    [Environment]::SetEnvironmentVariable('NEXORA_DATABASE_URL', $previousUrl, 'Process')
    Remove-Variable runtimeUrl -ErrorAction SilentlyContinue
    Pop-Location
}
