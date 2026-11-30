param([switch]$MediaUpdate)
$ErrorActionPreference = 'Stop'
$siteRoot = Split-Path -Parent $PSScriptRoot
$buildRoot = Join-Path $siteRoot 'dist-continuity'
$artifactRoot = Join-Path (Split-Path -Parent $siteRoot) 'artifacts'
$siteConfig = Get-Content -LiteralPath (Join-Path $siteRoot 'continuity/site.json') -Raw | ConvertFrom-Json
$branch = (& git -C $siteRoot branch --show-current)
if ($branch -ne $siteConfig.branch) { throw 'Package the clone only from continuity/current-site.' }
if ((& git -C $siteRoot status --porcelain) -and -not $MediaUpdate) { throw 'Commit changes before packaging a reproducible deployment artifact.' }
if (-not (Test-Path -LiteralPath (Join-Path $buildRoot '.htaccess'))) { throw 'Run the continuity build and redirect preparation first.' }
if (Test-Path -LiteralPath (Join-Path $buildRoot '__responsive-qa.html')) { throw 'Rebuild to remove the local QA harness before packaging.' }
$builtRules = Get-Content -LiteralPath (Join-Path $buildRoot '.htaccess') -Raw
$builtSitemap = Get-Content -LiteralPath (Join-Path $buildRoot 'sitemap.xml') -Raw
if (-not $builtRules.Contains($siteConfig.origin) -or $builtRules.Contains('newlifespring.org') -or $builtSitemap.Contains('newlifespring.org')) { throw 'Build targets the wrong hostname; rebuild for newlifecrc.org.' }
$robots = Get-Content -LiteralPath (Join-Path $buildRoot 'robots.txt') -Raw
$buildMode = if ($robots.Contains('Disallow: /')) { 'preview' } else { 'release-candidate' }
New-Item -ItemType Directory -Path $artifactRoot -Force | Out-Null
$archivePath = Join-Path $artifactRoot ('newlifecrc-continuity-' + $buildMode + '-' + (Get-Date -Format 'yyyyMMdd-HHmmss') + '.zip')
Add-Type -AssemblyName System.IO.Compression.FileSystem
[System.IO.Compression.ZipFile]::CreateFromDirectory($buildRoot, $archivePath)
$hash = Get-FileHash -LiteralPath $archivePath -Algorithm SHA256
$manifest = [ordered]@{
  artifact = [System.IO.Path]::GetFileName($archivePath)
  sha256 = $hash.Hash
  generatedAt = (Get-Date).ToUniversalTime().ToString('o')
  gitCommit = (& git -C $siteRoot rev-parse HEAD)
  gitWorkingTreeDirty = [bool](& git -C $siteRoot status --porcelain)
  branch = $branch
  targetOrigin = $siteConfig.origin
  mode = $buildMode
  purpose = 'Prepared artifact, not a deployment. Follow continuity/HOSTINGER_CHECKLIST.md.'
  mediaUpdate = [bool]$MediaUpdate
  integrationsSha256 = (Get-FileHash -LiteralPath (Join-Path $siteRoot 'continuity/integrations.json')).Hash
}
$manifest | ConvertTo-Json | Set-Content -LiteralPath ($archivePath + '.json') -Encoding utf8
Write-Output $archivePath
