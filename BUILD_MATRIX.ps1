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

  # The unpacked development artifact needs the Matrix icon before Electron
  # starts the tray and BrowserWindow. Keep this copy inside the official
  # build procedure so the runtime cannot fall back to the upstream icon.
  $ReleaseAssets = Join-Path $ProjectRoot 'release\app\assets'
  New-Item -ItemType Directory -Force -Path $ReleaseAssets | Out-Null
  Copy-Item -LiteralPath (Join-Path $ProjectRoot 'assets\matrix-icon.svg') -Destination (Join-Path $ReleaseAssets 'matrix-icon.svg') -Force

  # electron-vite keeps the runtime package manifest under release/app. Align
  # only its user-facing metadata; the technical package name and namespaces
  # remain those of the preserved Chatbox CE base.
  $RuntimePackagePath = Join-Path $ProjectRoot 'release\app\package.json'
  $RuntimePackage = Get-Content -LiteralPath $RuntimePackagePath -Raw | ConvertFrom-Json
  $RuntimePackage.productName = 'Matrix'
  $RuntimePackage.version = '1.0.0'
  $RuntimePackage.author = @{ name = 'Ferreira Technology' }
  $RuntimePackage | ConvertTo-Json -Depth 20 | Set-Content -LiteralPath $RuntimePackagePath -Encoding utf8
}
finally {
  Pop-Location
}

Write-Host 'Build oficial concluído.'
