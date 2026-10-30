# Dot-source this before every CLI call; agent tool calls may use fresh shells.
$ErrorActionPreference = 'Stop'
$toolDir = Split-Path -Parent $PSScriptRoot
$sessionPath = Join-Path $toolDir '.runtime/session.json'
if (-not (Test-Path -LiteralPath $sessionPath)) {
    throw 'Run tools/browser-use/setup/start-session.ps1 first.'
}
$session = Get-Content -LiteralPath $sessionPath -Raw -Encoding UTF8 | ConvertFrom-Json
$env:BU_CDP_URL = $session.cdp_url
Remove-Item Env:BU_CDP_WS -ErrorAction SilentlyContinue
$env:BU_NAME = $session.daemon_name
$env:BH_HOME = $session.harness_home
$env:BH_AGENT_WORKSPACE = $session.agent_workspace
$env:BH_TAB_MARKER = '0'
$env:BH_RECORD = '1'
$env:BH_DOMAIN_SKILLS = '0'
$env:ESHOP_BASE_URL = $session.base_url
$env:ESHOP_EVIDENCE_DIR = $session.evidence_dir
$env:PYTHONIOENCODING = 'utf-8'
$env:PYTHONUNBUFFERED = '1'
$OutputEncoding = New-Object System.Text.UTF8Encoding($false)
[Console]::OutputEncoding = $OutputEncoding
