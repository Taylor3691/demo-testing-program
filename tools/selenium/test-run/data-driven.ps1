param(
    [switch]$Headless,
    [double]$StepDelay = 1,
    [string]$BaseUrl = 'http://localhost:5173',
    [string]$ApiUrl = 'http://localhost:3000',
    [string]$DataFile
)

$ErrorActionPreference = 'Stop'
$toolDir = Split-Path -Parent $PSScriptRoot
$pythonPath = Join-Path $toolDir '.venv/Scripts/python.exe'
if (-not (Test-Path -LiteralPath $pythonPath)) {
    throw 'Create tools/selenium/.venv and install setup/requirements.txt first; see the data-driven README.'
}
if ($StepDelay -lt 0) { throw 'StepDelay must be zero or positive.' }
$runId = Get-Date -Format 'yyyyMMdd-HHmmss-fff'
$reportDir = Join-Path $toolDir "test-summary/data-driven/$runId"
New-Item -ItemType Directory -Path $reportDir -Force | Out-Null
$testPath = Join-Path $toolDir 'test-cases/data-driven'
$testArguments = @(
    '-m', 'pytest', $testPath, '-v', '-s', '--tb=short',
    "--base-url=$BaseUrl", "--api-url=$ApiUrl", "--step-delay=$StepDelay",
    "--html=$reportDir/report.html", '--self-contained-html',
    "--junitxml=$reportDir/results.xml", "--artifacts-dir=$reportDir"
)
if ($Headless) { $testArguments += '--headless' }
if ($DataFile) { $testArguments += "--data-file=$DataFile" }
& $pythonPath @testArguments
$testExitCode = $LASTEXITCODE
Write-Output "Report: $reportDir/report.html"
exit $testExitCode
