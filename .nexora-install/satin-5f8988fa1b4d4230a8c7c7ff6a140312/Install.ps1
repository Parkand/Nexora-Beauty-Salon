$ErrorActionPreference='Stop'
$root='F:\Nexora Beauty Salon'
Set-Location -LiteralPath $root
if(![IO.File]::ReadAllText((Join-Path $root 'app\(suite)\layout.tsx')).Contains('/champagne/theme.css')){throw 'Suite theme not confirmed. No change.'}
$file=Join-Path $root 'public\champagne\theme.css'
$css=[IO.File]::ReadAllText($file)
$block=[IO.File]::ReadAllText((Join-Path $PSScriptRoot 'satin.css'))
if($css.Contains($block)){Write-Host 'Satin v2 already installed.';return}
if($css.Contains('/* Nexora satin v2 */')){throw 'Satin v2 differs locally. No change.'}
[IO.File]::AppendAllText($file,"`n"+$block)
Write-Host 'Installed Satin v2 for both themes.'
