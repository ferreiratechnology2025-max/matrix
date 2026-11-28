[CmdletBinding()]
param()

$ErrorActionPreference = 'Stop'

$ProjectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$AppRoot = Join-Path $ProjectRoot 'release\app'
$ElectronExe = Join-Path $ProjectRoot 'node_modules\electron\dist\electron.exe'
$EntryPoint = Join-Path $AppRoot 'dist\main\main.js'
$ProfilePath = 'D:\matrix-ce-data'

if (-not (Test-Path -LiteralPath $ElectronExe -PathType Leaf)) {
  throw "Electron não encontrado: $ElectronExe"
}
if (-not (Test-Path -LiteralPath $EntryPoint -PathType Leaf)) {
  throw "Build ausente: $EntryPoint. Execute BUILD_MATRIX.ps1 primeiro."
}

New-Item -ItemType Directory -Force -Path $ProfilePath | Out-Null

$arguments = @(
  $EntryPoint
  "--user-data-dir=$ProfilePath"
)

Write-Host "Aplicação: $EntryPoint"
Write-Host "Perfil persistente: $ProfilePath"
Write-Host 'Abrindo Matrix CE...'

Start-Process -FilePath $ElectronExe -ArgumentList $arguments -WorkingDirectory $AppRoot | Out-Null
