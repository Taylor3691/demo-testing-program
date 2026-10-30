# PowerShell setup script for Katalon Studio Automation Environment
Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "   Katalon Studio Automation - Environment Setup & Verify   " -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan

# 1. Check Java JDK
Write-Host "`n[1/3] Kiem tra Java Runtime Environment..." -ForegroundColor Yellow
try {
    $javaVer = java -version 2>&1 | Select-Object -First 1
    Write-Host "  -> Java duoc tim thay: $javaVer" -ForegroundColor Green
} catch {
    Write-Host "  -> CANH BAO: Khong tim thay Java tren PATH. Katalon Studio can Java 17+." -ForegroundColor Red
}

# 2. Check SUT Backend (port 3000)
Write-Host "`n[2/3] Kiem tra Backend API EShop (http://localhost:3000)..." -ForegroundColor Yellow
try {
    $backend = Invoke-WebRequest -Uri "http://localhost:3000/api/products" -Method Get -TimeoutSec 3 -ErrorAction SilentlyContinue
    if ($backend.StatusCode -eq 200) {
        Write-Host "  -> Backend API dang hoat dong tot (HTTP 200 OK)." -ForegroundColor Green
    } else {
        Write-Host "  -> Backend phan hoi ma: $($backend.StatusCode)" -ForegroundColor Yellow
    }
} catch {
    Write-Host "  -> CHUA KHOI DONG BACKEND! Vui long mo terminal rieng:" -ForegroundColor Red
    Write-Host "     cd eshop-sut/backend; node server.js" -ForegroundColor Gray
}

# 3. Check SUT Frontend Web (port 5173)
Write-Host "`n[3/3] Kiem tra Frontend Web EShop (http://localhost:5173)..." -ForegroundColor Yellow
try {
    $frontend = Invoke-WebRequest -Uri "http://localhost:5173" -Method Get -TimeoutSec 3 -ErrorAction SilentlyContinue
    if ($frontend.StatusCode -eq 200) {
        Write-Host "  -> Frontend Web dang hoat dong tot (HTTP 200 OK)." -ForegroundColor Green
    } else {
        Write-Host "  -> Frontend phan hoi ma: $($frontend.StatusCode)" -ForegroundColor Yellow
    }
} catch {
    Write-Host "  -> CHUA KHOI DONG FRONTEND! Vui long mo terminal rieng:" -ForegroundColor Red
    Write-Host "     cd eshop-sut/frontend-web; npm run dev -- --port 5173 --strictPort" -ForegroundColor Gray
}

Write-Host "`nHoan tat kiem tra moi truong Katalon Studio.`n" -ForegroundColor Cyan

