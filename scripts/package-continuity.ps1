$ErrorActionPreference = 'Stop'
$siteRoot = Split-Path -Parent $PSScriptRoot
$buildRoot = Join-Path $siteRoot 'dist-continuity'
$artifactRoot = Join-Path (Split-Path -Parent $siteRoot) 'artifacts'
if (-not (Test-Path -LiteralPath (Join-Path $buildRoot '.htaccess'))) { throw 'Run the continuity build and redirect preparation first.' }
if (Test-Path -LiteralPath (Join-Path $buildRoot '__responsive-qa.html')) { throw 'Rebuild to remove the local QA harness before packaging.' }
New-Item -ItemType Directory -Path $artifactRoot -Force | Out-Null
$archivePath = Join-Path $artifactRoot ('newlife-continuity-preview-' + (Get-Date -Format 'yyyyMMdd-HHmmss') + '.zip')
Add-Type -AssemblyName System.IO.Compression.FileSystem
[System.IO.Compression.ZipFile]::CreateFromDirectory($buildRoot, $archivePath)
$hash = Get-FileHash -LiteralPath $archivePath -Algorithm SHA256
$manifest = [ordered]@{
  artifact = [System.IO.Path]::GetFileName($archivePath)
  sha256 = $hash.Hash
  generatedAt = (Get-Date).ToUniversalTime().ToString('o')
  gitCommit = (& git -C $siteRoot rev-parse HEAD)
  gitWorkingTreeDirty = [bool](& git -C $siteRoot status --porcelain)
  purpose = 'Preview only. Production release requires launch checks and indexability enabled.'
}
$manifest | ConvertTo-Json | Set-Content -LiteralPath ($archivePath + '.json') -Encoding utf8
Write-Output $archivePath
