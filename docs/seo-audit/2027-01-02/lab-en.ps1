param($OutputRoot="$HOME/calma-private-20270102")
$lh=(Get-ChildItem "$env:LOCALAPPDATA/npm-cache/_npx/*/node_modules/.bin/lighthouse.cmd" | Select-Object -First 1).FullName
if (!$lh) { $lh=(Get-Command lighthouse.cmd).Source }
foreach ($device in 'mobile','desktop') {
 $extra=@()
 if ($device -eq 'desktop') { $extra=@('--preset=desktop') }
 foreach($slug in 'pink-noise-app',''){
  $out= "$OutputRoot/lh-en-$device-$($slug.Replace('/','_')).json"
  if (Test-Path $out) {continue}
  & $lh "https://www.calmasounds.com/$slug" '--only-categories=performance' '--chrome-flags=--headless --disable-background-networking' --extra-headers=./headers-en.json --quiet --output=json "--output-path=$out" @extra
 }
}

