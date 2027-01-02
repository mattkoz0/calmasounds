param($OutputRoot="$HOME/calma-private-20270102")
$lh=(Get-ChildItem "$env:LOCALAPPDATA/npm-cache/_npx/*/node_modules/.bin/lighthouse.cmd" | Select-Object -First 1).FullName
if (!$lh) { $lh=(Get-Command lighthouse.cmd).Source }
foreach ($device in 'mobile','desktop') {
 $extra=@()
 if ($device -eq 'desktop') { $extra=@('--preset=desktop') }
 foreach($slug in '','sleep-sounds-app','blog','blog/best-sounds-for-sleep','calma-vs-calm','pink-noise-app','pl'){
  $out= "$OutputRoot/lh-$device-$($slug.Replace('/','_')).json"
  if (Test-Path $out) {continue}
  & $lh "https://www.calmasounds.com/$slug" '--only-categories=performance' '--chrome-flags=--headless --disable-background-networking' --quiet --output=json "--output-path=$out" @extra
 }
}
