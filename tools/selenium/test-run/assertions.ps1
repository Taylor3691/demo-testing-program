param(
    [switch]$DemoFail,
    [switch]$Headless,
    [double]$StepDelay = 1,
    [string]$BaseUrl = 'http://localhost:5173',
    [string]$ApiUrl = 'http://localhost:3000'
)

$ErrorActionPreference = 'Stop'
$toolDir = Split-Path -Parent $PSScriptRoot
$pythonPath = Join-Path $toolDir '.venv/Scripts/python.exe'
if (-not (Test-Path -LiteralPath $pythonPath)) {
    throw 'Create tools/selenium/.venv and install setup/requirements.txt first; see the assertions README.'
}
if ($StepDelay -lt 0) { throw 'StepDelay must be zero or positive.' }
$mode = if ($DemoFail) { 'fail' } else { 'pass' }
$runId = Get-Date -Format 'yyyyMMdd-HHmmss-fff'
$reportDir = Join-Path $toolDir "test-summary/assertions/$runId-$mode"
New-Item -ItemType Directory -Path $reportDir -Force | Out-Null
$testPath = Join-Path $toolDir 'test-cases/basic-test'
$testArguments = @(
    '-m', 'pytest', $testPath, '-v', '-s', '--tb=short',
    "--base-url=$BaseUrl", "--api-url=$ApiUrl", "--step-delay=$StepDelay",
    "--html=$reportDir/report.html", '--self-contained-html',
    "--junitxml=$reportDir/results.xml", "--artifacts-dir=$reportDir"
)
if ($Headless) { $testArguments += '--headless' }
if ($DemoFail) { $testArguments += '--expected-error=This text is intentionally wrong' }
& $pythonPath @testArguments
$testExitCode = $LASTEXITCODE
Write-Output "Report: $reportDir/report.html"
exit $testExitCode
