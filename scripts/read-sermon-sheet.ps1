param([string]$Workbook, [string]$OutputFile)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [IO.Compression.ZipFile]::OpenRead($Workbook)
try {
 function Read-XmlEntry([string]$name) {
  $entry = $zip.GetEntry($name)
  if (-not $entry) { throw "Missing workbook component: $name" }
  $reader = New-Object IO.StreamReader($entry.Open())
  try { return [xml]$reader.ReadToEnd() } finally { $reader.Dispose() }
 }
 $book = Read-XmlEntry 'xl/workbook.xml'
 if ($book.workbook.workbookPr.date1904 -eq '1') { throw 'Save this workbook using the standard Excel 1900 date system.' }
 $sheet = @($book.workbook.sheets.sheet | Where-Object name -eq 'Sermons')[0]
 if (-not $sheet) { throw 'Keep the worksheet named Sermons.' }
 $rid = $sheet.GetAttribute('id', 'http://schemas.openxmlformats.org/officeDocument/2006/relationships')
 $rels = Read-XmlEntry 'xl/_rels/workbook.xml.rels'
 $target = ($rels.Relationships.Relationship | Where-Object Id -eq $rid).Target
 $sheetPath = if ($target.StartsWith('/')) { $target.TrimStart('/') } else { 'xl/' + $target }
 $shared = @()
 if ($zip.GetEntry('xl/sharedStrings.xml')) {
  $strings = Read-XmlEntry 'xl/sharedStrings.xml'
  $shared = @($strings.SelectNodes('//*[local-name()="si"]') | ForEach-Object { ($_.SelectNodes('.//*[local-name()="t"]') | ForEach-Object InnerText) -join '' })
 }
 $xml = Read-XmlEntry $sheetPath
 $rows = @()
 foreach ($row in $xml.worksheet.sheetData.row) {
  $values = @('', '', '', '', '', '', '')
  foreach ($cell in $row.c) {
   $column = $cell.r -replace '\d',''
   if ($column -notmatch '^[A-G]$') { continue }
   if ($cell.f) { throw "Cell $($cell.r): use a value, not a formula." }
   $value = [string]$cell.v
   if ($cell.t -eq 's') { $value = $shared[[int]$value] }
   if ($cell.t -eq 'inlineStr') { $value = ($cell.SelectNodes('.//*[local-name()="t"]') | ForEach-Object InnerText) -join '' }
   $values[[int][char]$column - [int][char]'A'] = $value
  }
  $rows += ,@{row=[int]$row.r; values=$values}
 }
 ConvertTo-Json -InputObject $rows -Depth 5 | Set-Content -LiteralPath $OutputFile -Encoding UTF8
} finally { $zip.Dispose() }

