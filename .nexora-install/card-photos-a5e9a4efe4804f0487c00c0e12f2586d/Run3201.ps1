$ErrorActionPreference='Stop'
Set-Location -LiteralPath 'F:\Nexora Beauty Salon'
if([Net.NetworkInformation.IPGlobalProperties]::GetIPGlobalProperties().GetActiveTcpListeners() | Where-Object Port -eq 3201){throw '3201 is busy. Nothing stopped.'}
$cli=Join-Path (Get-Location).Path 'node_modules\next\dist\bin\next'
if(!(Test-Path -LiteralPath $cli)){throw 'Local Next.js missing.'}
$prior=$env:NEXORA_DATABASE_URL; $origin=$env:NEXORA_PREVIEW_ORIGIN
try {
 if(!$prior){$cred=Import-Clixml -LiteralPath (Join-Path $env:LOCALAPPDATA 'NexoraBeauty\Credentials\service-pricing-app.xml'); if($cred.UserName -ne 'nexora_beauty_app'){throw 'Unexpected saved account.'}; $env:NEXORA_DATABASE_URL='postgresql://nexora_beauty_app:'+ [uri]::EscapeDataString($cred.GetNetworkCredential().Password)+'@127.0.0.1:5432/nexora_beauty_salon'}
 $env:NEXORA_PREVIEW_ORIGIN='http://127.0.0.1:3201'; & node.exe $cli dev --hostname 127.0.0.1 --port 3201; if($LASTEXITCODE){throw 'Next.js exited.'}
} finally {$env:NEXORA_DATABASE_URL=$prior;$env:NEXORA_PREVIEW_ORIGIN=$origin}
