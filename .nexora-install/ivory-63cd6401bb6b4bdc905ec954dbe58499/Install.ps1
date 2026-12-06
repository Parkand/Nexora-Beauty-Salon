$ErrorActionPreference='Stop'
$root='F:\Nexora Beauty Salon'
Set-Location -LiteralPath $root
$dir=Join-Path $root 'public\champagne'; $theme=Join-Path $dir 'theme.css'; $assets=Join-Path $dir 'ivory-v1'
$layout=Join-Path $root 'app\(suite)\layout.tsx'
if(![IO.File]::ReadAllText($layout).Contains('/champagne/theme.css')){throw 'Suite theme link not confirmed. No changes.'}
$css=[IO.File]::ReadAllText($theme); $block=[IO.File]::ReadAllText((Join-Path $PSScriptRoot 'ivory.css')); $installed=$css.Contains($block)
if(!$installed -and $css.Contains('/* Nexora ivory background v1 */')){throw 'Existing ivory block differs; nothing overwritten.'}
foreach($name in 'flowers.webp','mirror.webp'){
 $src=Join-Path $PSScriptRoot $name; $dst=Join-Path $assets $name; $hash=(Get-FileHash -LiteralPath $src).Hash
 if((Test-Path -LiteralPath $dst) -and (Get-FileHash -LiteralPath $dst).Hash -ne $hash){throw "Asset conflict: $dst"}
}
[void][IO.Directory]::CreateDirectory($assets)
foreach($name in 'flowers.webp','mirror.webp'){ $dst=Join-Path $assets $name; if(!(Test-Path -LiteralPath $dst)){[IO.File]::Copy((Join-Path $PSScriptRoot $name),$dst,$false)} }
if(!$installed){[IO.File]::AppendAllText($theme,"`n"+$block)}
Write-Host 'Ivory background installed. Existing card rules retained.'
