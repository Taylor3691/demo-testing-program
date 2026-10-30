# PowerShell script to verify and setup mabl CLI environment
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "       mabl CLI Automation - Environment Setup & Verify     " -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan

# 1. Check Node.js & npm
Write-Host "`n[1/3] Kiem tra Node.js..." -ForegroundColor Yellow
try {
    $nodeVer = node -v
    Write-Host "  -> Node.js duoc tim thay: $nodeVer" -ForegroundColor Green
} catch {
    Write-Host "  -> CANH BAO: Khong tim thay Node.js. Vui long cai dat Node.js 18+." -ForegroundColor Red
}

# 2. Check mabl CLI
Write-Host "`n[2/3] Kiem tra mabl CLI..." -ForegroundColor Yellow
if (Get-Command mabl -ErrorAction SilentlyContinue) {
    $mablVer = mabl --version
    Write-Host "  -> mabl CLI da cai dat: $mablVer" -ForegroundColor Green
} else {
    Write-Host "  -> mabl CLI chua duoc cai dat toan cuc. Cai dat bang:" -ForegroundColor Yellow
    Write-Host "     npm install -g @mablhq/mabl-cli" -ForegroundColor Gray
}

# 3. Check SUT endpoints
Write-Host "`n[3/3] Kiem tra EShop AUT (http://localhost:5173 va http://localhost:3000)..." -ForegroundColor Yellow
try {
    $frontend = Invoke-WebRequest -Uri "http://localhost:5173" -Method Get -TimeoutSec 3 -ErrorAction SilentlyContinue
    if ($frontend.StatusCode -eq 200) {
        Write-Host "  -> Frontend Web dang chay (HTTP 200 OK)." -ForegroundColor Green
    }
} catch {
    Write-Host "  -> Frontend Web chua chay (cd eshop-sut/frontend-web; npm run dev -- --port 5173 --strictPort)" -ForegroundColor Red
}

try {
    $backend = Invoke-WebRequest -Uri "http://localhost:3000/api/products" -Method Get -TimeoutSec 3 -ErrorAction SilentlyContinue
    if ($backend.StatusCode -eq 200) {
        Write-Host "  -> Backend API dang chay (HTTP 200 OK)." -ForegroundColor Green
    }
} catch {
    Write-Host "  -> Backend API chua chay (cd eshop-sut/backend; node server.js)" -ForegroundColor Red
}

Write-Host "`nHoan tat kiem tra moi truong mabl.`n" -ForegroundColor Cyan

