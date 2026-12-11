param (
    [string]$TestSuite = "BasicTestSuite",
    [string]$Browser = "Chrome",
    [string]$ApiKey = $env:KATALON_API_KEY
)

$projectPath = Join-Path $PSScriptRoot "..\setup\katalon-project.prj"
$reportPath = Join-Path $PSScriptRoot "..\test-summary\reports"

Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "   Katalon Runtime Engine (KRE) Test Suite Execution        " -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "Suite       : $TestSuite"
Write-Host "Browser     : $Browser"
Write-Host "Project     : $projectPath"
Write-Host "Report Dir  : $reportPath"

$kreCmd = "katalonc -noSplash -runMode=console -projectPath=`"$projectPath`" -retry=0 -testSuitePath=`"Test Suites/$TestSuite`" -browserType=`"$Browser`" -executionProfile=`"default`" -reportFolder=`"$reportPath`""

if ($ApiKey) {
    $kreCmd += " -apiKey=`"$ApiKey`""
}

Write-Host "`nLenh thuc thi KRE:" -ForegroundColor Yellow
Write-Host $kreCmd -ForegroundColor Gray

if (Get-Command katalonc -ErrorAction SilentlyContinue) {
    Invoke-Expression $kreCmd
} else {
    Write-Host "`n[LUU Y] Lenh 'katalonc' chua co trong PATH he thong." -ForegroundColor Yellow
    Write-Host "Ban co the chay truc tiep test case bang GUI Katalon Studio bang cach:" -ForegroundColor Green
    Write-Host "1. Mo Katalon Studio -> Open Project tai tools/katalon/setup/katalon-project.prj"
    Write-Host "2. Chon Test Suite hoac Test Case can chay -> Bam Run tren Chrome.`n"
}

