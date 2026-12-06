$ErrorActionPreference='Stop'
Set-Location -LiteralPath 'F:\Nexora Beauty Salon'
$file=(Resolve-Path -LiteralPath 'public\shared\ui.css').Path
$css=[IO.File]::ReadAllText($file)
$block=@'
/* Nexora suite theme icons v3 */
html[data-theme="dark"] button[data-toggle-theme] .glyph > svg { display:none!important; }
html[data-theme="dark"] button[data-toggle-theme] .glyph::before {
 content:""; display:block; width:21px; height:21px; background-color:currentColor;
 mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1.7' stroke-linecap='round'%3E%3Ccircle cx='12' cy='12' r='4'/%3E%3Cpath d='M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42'/%3E%3C/svg%3E") center/contain no-repeat;
}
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
if($css.Contains('/* Nexora suite theme icons v3 */')){throw 'Existing patch differs. No change.'}
$backup=Join-Path $PSScriptRoot ('ui-'+[guid]::NewGuid()+'.css.bak');[IO.File]::Copy($file,$backup);[IO.File]::AppendAllText($file,"`n"+$block+"`n")
Write-Host "Installed in $file. Backup: $backup"
