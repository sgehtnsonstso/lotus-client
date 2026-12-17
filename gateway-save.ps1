$ErrorActionPreference = 'Stop'
Set-Location (Join-Path $PSScriptRoot 'gateway')
$env:NO_COLOR = '1'
$output = & npx.cmd --yes wrangler@4.173.1 deploy | Tee-Object -Variable deployment
$output | Write-Host
if ($LASTEXITCODE -ne 0) { exit 1 }
$match = [regex]::Match(($deployment -join " "), 'https://lotus-api\.[a-zA-Z0-9-]+\.workers\.dev\b')
if (!$match.Success) {
    Write-Error 'Keine Worker-URL gefunden. Eigene HTTPS-Adresse in gateway-origin.txt eintragen.'
    exit 1
}
$url = $match.Value
if ((Invoke-RestMethod $url).version -lt 11) {throw 'Gateway 11 fehlt'}
$status = Invoke-RestMethod "$url/v1/studio/eu/status"
if (!$status.studio) {throw 'Studio fehlt'}
Set-Content -Path (Join-Path $PSScriptRoot 'gateway-origin.txt') -Value $url -Encoding Ascii
Write-Host "Battle.net Redirect: $url/callback"
$status
Invoke-RestMethod "$url/health"
