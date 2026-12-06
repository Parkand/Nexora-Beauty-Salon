$ErrorActionPreference='Stop'
$root='F:\Nexora Beauty Salon'
Set-Location -LiteralPath $root
$theme=Join-Path $root 'public\champagne\theme.css'
$module=Join-Path $root 'app\(suite)\panel\service-edit.html\service-ui.module.css'
$layout=[IO.File]::ReadAllText((Join-Path $root 'app\(suite)\layout.tsx'))
if (!$layout.Contains('/champagne/theme.css')) { throw 'Shared theme not confirmed in suite layout; no changes.' }
$files=@($theme,$module)
$old=@(); foreach ($p in $files){$old+=,[IO.File]::ReadAllText($p)}
if ($old[1] -notmatch '\.preview\b' -or $old[1] -notmatch '\.card\b'){throw 'Expected service card styles missing.'}
$mark='/* Nexora floral cards v1 */'
$fragment=[IO.File]::ReadAllText((Join-Path $PSScriptRoot 'theme.fragment.css'))
$parts=@($fragment,"$mark`n.card { composes: nx-floral-form from global; }`n.preview { composes: nx-floral-card from global; }`n")
for($i=0;$i -lt 2;$i++){if($old[$i].Contains($mark) -and !$old[$i].Contains($parts[$i])){throw 'Existing floral rules differ. No overwrite.'}}
for($i=0;$i -lt 2;$i++){if(!$old[$i].Contains($mark)){[IO.File]::AppendAllText($files[$i],"`n"+$parts[$i]);Write-Host "Updated: $($files[$i])"}else{Write-Host "Already installed: $($files[$i])"}}
