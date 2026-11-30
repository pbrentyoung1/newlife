param([switch]$CheckOnly)
$ErrorActionPreference = 'Stop'
$siteRoot = Split-Path -Parent $PSScriptRoot
Set-Location -LiteralPath $siteRoot
$work = Join-Path $siteRoot 'Media Updates'
$run = Join-Path $work ('Backups/' + (Get-Date -Format 'yyyyMMdd-HHmmss-fff'))
try {
 if ((& git branch --show-current) -ne 'continuity/current-site') { throw 'Open the continuity site folder, not the redesign folder.' }
 $node = Join-Path $env:USERPROFILE '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node.exe'
 if (-not (Test-Path -LiteralPath $node)) { $node = (Get-Command node -ErrorAction Stop).Source }
 $version = & $node --version
 if ($LASTEXITCODE -ne 0 -or [int]($version.TrimStart('v').Split('.')[0]) -lt 24) { throw 'This updater needs Node.js 24 or later.' }
 New-Item -ItemType Directory -Path $run -Force | Out-Null
 Copy-Item -LiteralPath (Join-Path $work 'Sermons.xlsx') -Destination $run
 Copy-Item -LiteralPath 'continuity/integrations.json' -Destination $run
 if (Test-Path 'continuity/additional-sermons.json') { Copy-Item 'continuity/additional-sermons.json' $run }
 & "$PSScriptRoot/read-sermon-sheet.ps1" -Workbook (Join-Path $work 'Sermons.xlsx') -OutputFile (Join-Path $run 'rows.json')
 & $node scripts/import-sermon-sheet.mjs (Join-Path $run 'rows.json') --check
 if ($LASTEXITCODE -ne 0) { throw 'Fix the rows listed above, save and close Excel, then try again. Nothing was imported.' }
 if ($CheckOnly) { Write-Host 'Spreadsheet check passed. No site files changed.'; exit 0 }
 & $node scripts/check-sheet-media.mjs (Join-Path $run 'rows.json')
 if ($LASTEXITCODE -ne 0) { throw 'A hosted recording is not ready. Upload it first or use its YouTube link.' }
 & $node scripts/import-sermon-sheet.mjs (Join-Path $run 'rows.json')
 if ($LASTEXITCODE -ne 0) { throw 'Import failed. The previous configuration is in the Backups folder.' }
 foreach ($script in @('prepare-continuity','build-continuity','prepare-redirects','audit-continuity')) {
  & $node "scripts/$script.mjs"
  if ($LASTEXITCODE -ne 0) { throw "Website check failed ($script). No new upload ZIP was produced. See Backups for the previous settings." }
 }
 $archive = & "$PSScriptRoot/package-continuity.ps1" -MediaUpdate
 Copy-Item -LiteralPath $archive -Destination (Join-Path $work 'UPLOAD-THIS.zip') -Force
 Copy-Item -LiteralPath ($archive + '.json') -Destination (Join-Path $work 'UPLOAD-THIS.zip.json') -Force
 Write-Host "`nSUCCESS: Upload Media Updates\UPLOAD-THIS.zip to Hostinger. Nothing has been uploaded automatically."
 Write-Host 'Extract into a temporary folder, then move its contents into the real public_html and replace matching files.'
 Write-Host 'Preserve the recordings folder. Test the affected videos after upload.'
} catch {
 Write-Host "`nSTOPPED: $($_.Exception.Message)" -ForegroundColor Red
 Write-Host 'Do not upload an older ZIP. Fix the problem and rerun Update Website.'
 exit 1
}
