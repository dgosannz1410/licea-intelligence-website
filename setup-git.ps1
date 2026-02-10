# Script para inicializar Git y subir a GitHub
# Licea Intelligence Group - Landing Page

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  LICEA INTELLIGENCE GROUP" -ForegroundColor White
Write-Host "  Git Setup & GitHub Push" -ForegroundColor White
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Refrescar PATH
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")

# Paso 1: Verificar Git
Write-Host "[1/7] Verificando Git..." -ForegroundColor Yellow
git --version
if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: Git no encontrado" -ForegroundColor Red
    exit 1
}
Write-Host "OK" -ForegroundColor Green

# Paso 2: Configurar Git
Write-Host "[2/7] Configurando Git..." -ForegroundColor Yellow
git config --global user.name "Victor Manuel Rodriguez Licea"
git config --global user.email "ventas@liceaintelgroup.com"
Write-Host "OK" -ForegroundColor Green

# Paso 3: Inicializar repo
Write-Host "[3/7] Inicializando repositorio..." -ForegroundColor Yellow
if (Test-Path ".git") {
    Write-Host "Ya existe" -ForegroundColor Yellow
} else {
    git init
    Write-Host "OK" -ForegroundColor Green
}

# Paso 4: Preparar README
Write-Host "[4/7] Preparando archivos..." -ForegroundColor Yellow
if (Test-Path "README_GITHUB.md") {
    Copy-Item "README_GITHUB.md" "README.md" -Force
}
Write-Host "OK" -ForegroundColor Green

# Paso 5: Agregar archivos
Write-Host "[5/7] Agregando archivos..." -ForegroundColor Yellow
git add .
Write-Host "OK" -ForegroundColor Green

# Paso 6: Commit
Write-Host "[6/7] Creando commit..." -ForegroundColor Yellow
git commit -m "Initial commit: Licea Intelligence Group landing page"
Write-Host "OK" -ForegroundColor Green

# Paso 7: Branch main
Write-Host "[7/7] Configurando branch main..." -ForegroundColor Yellow
git branch -M main
Write-Host "OK" -ForegroundColor Green

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  REPOSITORIO LOCAL LISTO" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "SIGUIENTE PASO:" -ForegroundColor Yellow
Write-Host "1. Ve a: https://github.com/new" -ForegroundColor White
Write-Host "2. Nombre: licea-intelligence-website" -ForegroundColor White
Write-Host "3. NO marques 'Initialize with README'" -ForegroundColor White
Write-Host "4. Crea el repositorio" -ForegroundColor White
Write-Host ""
Write-Host "5. Luego ejecuta:" -ForegroundColor Yellow
Write-Host "   git remote add origin TU_URL.git" -ForegroundColor Cyan
Write-Host "   git push -u origin main" -ForegroundColor Cyan
Write-Host ""
