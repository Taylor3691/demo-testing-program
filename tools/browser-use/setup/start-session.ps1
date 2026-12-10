param(
    [string]$BaseUrl = 'http://localhost:5173',
    [switch]$NewSession,
    [ValidateSet('assertions', 'complex-checkout')][string]$Demo = 'assertions'
)

$ErrorActionPreference = 'Stop'
Get-Command browser-use -ErrorAction Stop | Out-Null
$toolDir = Split-Path -Parent $PSScriptRoot
$runtimeDir = Join-Path $toolDir '.runtime'
$profileDir = Join-Path $runtimeDir 'chrome-headed'
$endpoint = 'http://127.0.0.1:9223'
New-Item -ItemType Directory -Path $runtimeDir -Force | Out-Null

function Test-DemoChrome {
    try {
        $version = Invoke-RestMethod -Uri "$endpoint/json/version" -TimeoutSec 2
        return [bool]$version.webSocketDebuggerUrl
    } catch { return $false }
}

if (-not (Test-DemoChrome)) {
    $chromePath = @(
        "${env:ProgramFiles}/Google/Chrome/Application/chrome.exe",
        "${env:ProgramFiles(x86)}/Google/Chrome/Application/chrome.exe",
        "$env:LOCALAPPDATA/Google/Chrome/Application/chrome.exe"
    ) | Where-Object { Test-Path -LiteralPath $_ } | Select-Object -First 1
    if (-not $chromePath) { throw 'Install Google Chrome before starting the demo.' }
    $chromeArguments = @(
        '--remote-debugging-port=9223', "--user-data-dir=`"$profileDir`"",
        '--no-first-run', '--no-default-browser-check', '--window-size=1920,1080',
        '--force-device-scale-factor=1.25', '--disable-search-engine-choice-screen', 'about:blank'
    )
    # Visible Chrome is the interactive app the user records during the demo.
    Start-Process -FilePath $chromePath -ArgumentList $chromeArguments | Out-Null
    $deadline = (Get-Date).AddSeconds(20)
    while (-not (Test-DemoChrome)) {
        if ((Get-Date) -gt $deadline) { throw "Chrome did not start at $endpoint." }
        Start-Sleep -Milliseconds 250
    }
}

# Setup configures a connection only. The agent will perform the test live.
$sessionPath = Join-Path $runtimeDir 'session.json'
$daemonName = "eshop-$Demo-headed"
if (-not $NewSession -and (Test-Path -LiteralPath $sessionPath)) {
    $previous = Get-Content -LiteralPath $sessionPath -Raw -Encoding UTF8 | ConvertFrom-Json
    if ($previous.base_url -eq $BaseUrl.TrimEnd('/') -and $previous.daemon_name -eq $daemonName) {
        Write-Output "Existing demo session: $sessionPath"
        Write-Output "Evidence: $($previous.evidence_dir)"
        Write-Output "Ready. Paste the $Demo demo prompt into your coding agent."
        return
    }
}
$runId = Get-Date -Format 'yyyyMMdd-HHmmss-fff'
$evidenceDir = Join-Path $toolDir "test-summary/$Demo/agent-$runId"
New-Item -ItemType Directory -Path $evidenceDir -Force | Out-Null
$session = [ordered]@{
    base_url = $BaseUrl.TrimEnd('/')
    cdp_url = $endpoint
    daemon_name = $daemonName
    harness_home = (Join-Path $runtimeDir 'harness')
    agent_workspace = (Join-Path $toolDir 'agent-workspace')
    evidence_dir = $evidenceDir
}
$session | ConvertTo-Json | Set-Content -LiteralPath $sessionPath -Encoding UTF8
Write-Output "Demo session: $sessionPath"
Write-Output "Evidence: $evidenceDir"
Write-Output "Ready. Paste the $Demo demo prompt into your coding agent."
