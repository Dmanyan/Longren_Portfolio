param([switch]$NoBrowser)
$ErrorActionPreference='Stop'
$siteRoot=(Resolve-Path -LiteralPath $PSScriptRoot).Path
$statusUrl='http://127.0.0.1:4189/__portfolio_status'
function Read-PreviewStatus {
  try { Invoke-RestMethod -Uri $statusUrl -TimeoutSec 2 } catch { $null }
}
$status=Read-PreviewStatus
if($status -and ($status.app -ne 'longren-yan-portfolio' -or $status.root -ne $siteRoot)) {
  throw 'Port 4189 is being used by another preview. Close that preview before opening this portfolio.'
}
if(-not $status) {
  $nodeCommand=Get-Command node.exe -ErrorAction SilentlyContinue
  if(-not $nodeCommand) {throw 'Node.js was not found. Open this folder in Codex to start the website.'}
  $logDir=Join-Path $env:TEMP 'longren-portfolio-preview'
  New-Item -ItemType Directory -Force -Path $logDir | Out-Null
  $serverPath=Join-Path $siteRoot 'preview-server.mjs'
  $process=Start-Process -FilePath $nodeCommand.Source -ArgumentList @(('"'+$serverPath+'"')) -WorkingDirectory $siteRoot -WindowStyle Hidden -RedirectStandardOutput (Join-Path $logDir 'server.log') -RedirectStandardError (Join-Path $logDir 'server-error.log') -PassThru
  for($attempt=0;$attempt -lt 30;$attempt++) {
    $status=Read-PreviewStatus
    if($status){break}
    if($process.HasExited){break}
    Start-Sleep -Milliseconds 200
  }
  if(-not $status -or $status.app -ne 'longren-yan-portfolio' -or $status.root -ne $siteRoot) {
    throw ('The portfolio could not start. Details: '+(Join-Path $logDir 'server-error.log'))
  }
}
if(-not $NoBrowser){Start-Process 'http://127.0.0.1:4189/'}
Write-Output 'Portfolio ready at http://127.0.0.1:4189/'
