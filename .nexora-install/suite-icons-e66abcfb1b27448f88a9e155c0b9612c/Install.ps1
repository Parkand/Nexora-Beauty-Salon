$ErrorActionPreference='Stop'
Set-Location -LiteralPath 'F:\Nexora Beauty Salon'
$file=(Resolve-Path -LiteralPath 'public\shared\ui.css').Path
$css=[IO.File]::ReadAllText($file)
$block=@'
/* Nexora suite theme icons v2 */
button[data-toggle-theme] .theme-word {
 position:absolute!important; width:1px!important; height:1px!important;
 padding:0!important; margin:-1px!important; overflow:hidden!important;
 clip-path:inset(50%)!important; white-space:nowrap!important; border:0!important;
}
button.btn[data-toggle-theme] {
 box-sizing:border-box; display:inline-flex; align-items:center; justify-content:center;
 min-width:44px; min-height:44px; padding-inline:0.6rem; gap:0;
}
'@
if($css.Contains($block)){Write-Host 'Already installed.';return}
if($css.Contains('/* Nexora suite theme icons v2 */')){throw 'Existing patch differs. No change.'}
$backup=Join-Path $PSScriptRoot ('ui-'+[guid]::NewGuid()+'.css.bak');[IO.File]::Copy($file,$backup);[IO.File]::AppendAllText($file,"`n"+$block+"`n")
Write-Host "Installed in $file. Backup: $backup"
