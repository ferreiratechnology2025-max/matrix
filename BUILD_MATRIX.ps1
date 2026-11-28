[CmdletBinding()]
param()

$ErrorActionPreference = 'Stop'

$ProjectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$NodeExe = 'C:\Users\ferre\AppData\Local\hermes\node\node.exe'
$PnpmCjs = 'C:\Users\ferre\AppData\Local\node\corepack\v1\pnpm\10.33.2\bin\pnpm.cjs'
$ExpectedNode = 'v22.23.2'
$ExpectedPnpm = '10.33.0'
$NodeDirectory = Split-Path -Parent $NodeExe

if (-not (Test-Path -LiteralPath $NodeExe -PathType Leaf)) {
  throw "Node compatível não encontrado: $NodeExe"
}
if (-not (Test-Path -LiteralPath $PnpmCjs -PathType Leaf)) {
  throw "pnpm do cache não encontrado: $PnpmCjs"
}

$nodeVersion = (& $NodeExe --version).Trim()
$pnpmVersion = (& $NodeExe $PnpmCjs --version).Trim()
if ($nodeVersion -ne $ExpectedNode) {
  throw "Node incompatível. Esperado $ExpectedNode; encontrado $nodeVersion"
}
if ($pnpmVersion -ne $ExpectedPnpm) {
  throw "pnpm incompatível. Esperado $ExpectedPnpm; encontrado $pnpmVersion"
}

Write-Host "Node: $nodeVersion ($NodeExe)"
Write-Host "pnpm: $pnpmVersion ($PnpmCjs)"
Write-Host "Projeto: $ProjectRoot"

# The build script recursively invokes pnpm for build:main/preload/renderer.
# Put the compatible Node first so those child pnpm.cmd processes cannot fall
# back to the global Node 24 installation.
$env:Path = "$NodeDirectory;$env:Path"
$env:NODE = $NodeExe
$env:npm_node_execpath = $NodeExe

Push-Location $ProjectRoot
try {
  & $NodeExe $PnpmCjs run build
  if ($LASTEXITCODE -ne 0) {
    throw "Build oficial falhou com código $LASTEXITCODE"
  }
}
finally {
  Pop-Location
}

Write-Host 'Build oficial concluído.'
