$ErrorActionPreference = "Stop"

function Remove-TypeScriptComments {
    param([string]$filePath)
    
    $content = Get-Content $filePath -Raw
    $content = $content -replace '(?m)^\s*//.*$', ''
    $content = $content -replace '(?s)/\*.*?\*/', ''
    $content = $content -replace '(?m)^\s*\r?\n', ''
    $content = $content -replace '(\r?\n){3,}', "`r`n`r`n"
    
    Set-Content -Path $filePath -Value $content -NoNewline
}

function Remove-HTMLComments {
    param([string]$filePath)
    
    $content = Get-Content $filePath -Raw
    $content = $content -replace '<!--.*?-->', ''
    $content = $content -replace '(?m)^\s*\r?\n', ''
    $content = $content -replace '(\r?\n){3,}', "`r`n`r`n"
    
    Set-Content -Path $filePath -Value $content -NoNewline
}

function Remove-JavaComments {
    param([string]$filePath)
    
    $content = Get-Content $filePath -Raw
    $content = $content -replace '(?m)^\s*//.*$', ''
    $content = $content -replace '(?s)/\*.*?\*/', ''
    $content = $content -replace '(?m)^\s*\r?\n', ''
    $content = $content -replace '(\r?\n){3,}', "`r`n`r`n"
    
    Set-Content -Path $filePath -Value $content -NoNewline
}

Write-Host "Starting comment removal process..."

Write-Host "`nProcessing TypeScript files..."
$tsFiles = Get-ChildItem -Path "c:\Users\snehasre.s\IdeaProjects\TicketFlix\ticketflix-frontend\src" -Filter "*.ts" -Recurse
foreach ($file in $tsFiles) {
    Write-Host "Processing: $($file.FullName)"
    Remove-TypeScriptComments -filePath $file.FullName
}

Write-Host "`nProcessing HTML files..."
$htmlFiles = Get-ChildItem -Path "c:\Users\snehasre.s\IdeaProjects\TicketFlix\ticketflix-frontend\src" -Filter "*.html" -Recurse
foreach ($file in $htmlFiles) {
    Write-Host "Processing: $($file.FullName)"
    Remove-HTMLComments -filePath $file.FullName
}

Write-Host "`nProcessing Java files..."
$javaFiles = Get-ChildItem -Path "c:\Users\snehasre.s\IdeaProjects\TicketFlix\ticketflix-backend\ticketflix-backend\src\main\java" -Filter "*.java" -Recurse
foreach ($file in $javaFiles) {
    Write-Host "Processing: $($file.FullName)"
    Remove-JavaComments -filePath $file.FullName
}

Write-Host "`nComment removal complete!"
Write-Host "Total files processed:"
Write-Host "  TypeScript: $($tsFiles.Count)"
Write-Host "  HTML: $($htmlFiles.Count)"
Write-Host "  Java: $($javaFiles.Count)"
