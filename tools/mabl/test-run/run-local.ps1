param (
    [string]$TestId = "tc-mabl-verify-pass",
    [string]$EnvironmentId = "env-local-sut",
    [switch]$Headless = $true
)

Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "          mabl CLI Local Test Execution                     " -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "Test ID        : $TestId"
Write-Host "Environment ID : $EnvironmentId"
Write-Host "Headless       : $Headless"

$cmd = "mabl tests run --id $TestId --environment-id $EnvironmentId"
if ($Headless) {
    $cmd += " --headless"
}

Write-Host "`nLenh thuc thi: $cmd" -ForegroundColor Yellow

if (Get-Command mabl -ErrorAction SilentlyContinue) {
    Invoke-Expression $cmd
} else {
    Write-Host "`n[LUU Y] CLI 'mabl' chua co trong PATH he thong." -ForegroundColor Yellow
    Write-Host "Cai dat bang: npm install -g @mablhq/mabl-cli" -ForegroundColor Gray
    Write-Host "Hoac chay test truc tiep tren mabl Desktop App / Trainer GUI.`n" -ForegroundColor Green
}

