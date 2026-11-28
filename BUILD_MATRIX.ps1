[CmdletBinding()]
param()

$ErrorActionPreference = 'Stop'

$ProjectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$ExpectedNode = 'v22.23.2'
$ExpectedPnpm = '10.33.0'

$NodeExe = $env:MATRIX_NODE_PATH
if ([string]::IsNullOrWhiteSpace($NodeExe)) {
  $NodeCommand = Get-Command node -ErrorAction SilentlyContinue
  if ($null -eq $NodeCommand) {
    throw 'Node não encontrado no PATH. Defina MATRIX_NODE_PATH para o executável Node 22.23.2.'
  }
  $NodeExe = $NodeCommand.Source
}

$PnpmPath = $env:MATRIX_PNPM_PATH
if ([string]::IsNullOrWhiteSpace($PnpmPath)) {
  $PnpmCommand = Get-Command pnpm -ErrorAction SilentlyContinue
  if ($null -eq $PnpmCommand) {
    throw 'pnpm não encontrado no PATH. Defina MATRIX_PNPM_PATH para pnpm.cmd ou pnpm.cjs 10.33.0.'
  }
  $PnpmPath = $PnpmCommand.Source
}

$NodeDirectory = Split-Path -Parent $NodeExe
$PnpmIsScript = $PnpmPath -match '\.(cjs|js)$'

if (-not (Test-Path -LiteralPath $NodeExe -PathType Leaf)) {
  throw "Node compatível não encontrado: $NodeExe"
}
if (-not (Test-Path -LiteralPath $PnpmPath -PathType Leaf)) {
  throw "pnpm não encontrado: $PnpmPath"
}

$nodeVersion = (& $NodeExe --version).Trim()
if ($PnpmIsScript) {
  $pnpmVersion = (& $NodeExe $PnpmPath --version).Trim()
} else {
  $pnpmVersion = (& $PnpmPath --version).Trim()
}
if ($nodeVersion -ne $ExpectedNode) {
  throw "Node incompatível. Esperado $ExpectedNode; encontrado $nodeVersion"
}
if ($pnpmVersion -ne $ExpectedPnpm) {
  throw "pnpm incompatível. Esperado $ExpectedPnpm; encontrado $pnpmVersion"
}

Write-Host "Node: $nodeVersion ($NodeExe)"
Write-Host "pnpm: $pnpmVersion ($PnpmPath)"
Write-Host "Projeto: $ProjectRoot"

# The build script recursively invokes pnpm for build:main/preload/renderer.
# Put the compatible Node first so those child pnpm.cmd processes cannot fall
# back to the global Node 24 installation.
$env:Path = "$NodeDirectory;$env:Path"
$env:NODE = $NodeExe
$env:npm_node_execpath = $NodeExe

Push-Location $ProjectRoot
try {
  if ($PnpmIsScript) {
    & $NodeExe $PnpmPath run build
  } else {
    & $PnpmPath run build
  }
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
