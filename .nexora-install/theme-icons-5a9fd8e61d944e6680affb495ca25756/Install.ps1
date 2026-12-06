$ErrorActionPreference='Stop'
Set-Location -LiteralPath 'F:\Nexora Beauty Salon'
$file=Join-Path (Get-Location).Path 'components\reference.tsx'
$utf8=New-Object System.Text.UTF8Encoding($false,$true)
$src=[IO.File]::ReadAllText($file,$utf8)
$p='(?s)(<button\b[^<>]*\bdata-theme-toggle=""[^<>]*>\s*<Icon\s+name=\{opposite\}\s*/>)(\s*<span>\s*\{word\}\s*</span>)?(\s*</button>)'
$m=[regex]::Matches($src,$p)
if($m.Count -ne 1 -or $m[0].Value -notmatch 'aria-label=' -or $m[0].Value -notmatch 'appearance\.toggle'){throw 'Unexpected theme button. No change.'}
if(!$m[0].Groups[2].Success){Write-Host 'Already icon-only.'; return}
$g=$m[0].Groups[2]; $out=$src.Remove($g.Index,$g.Length)
$tmp=$file+'.'+[guid]::NewGuid()+'.tmp'; $backup=Join-Path $PSScriptRoot ('reference-'+[guid]::NewGuid()+'.tsx.bak')
try{[IO.File]::WriteAllText($tmp,$out,$utf8); [IO.File]::Replace($tmp,$file,$backup)}finally{if(Test-Path -LiteralPath $tmp){Remove-Item -LiteralPath $tmp}}
Write-Host "Icon-only theme switch installed. Backup: $backup"
