# PASO 2: Conectar con GitHub y hacer push
# Reemplaza TU_USUARIO con tu nombre de usuario de GitHub

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  PASO 2: PUSH A GITHUB" -ForegroundColor White
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Refrescar PATH
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")

Write-Host "INSTRUCCIONES:" -ForegroundColor Yellow
Write-Host "1. Copia la URL de tu repositorio de GitHub" -ForegroundColor White
Write-Host "   Ejemplo: https://github.com/TU_USUARIO/licea-intelligence-website.git" -ForegroundColor Gray
Write-Host ""

$repoURL = Read-Host "Pega aqui la URL de tu repositorio"

Write-Host ""
Write-Host "[1/2] Agregando remote origin..." -ForegroundColor Yellow
git remote add origin $repoURL

if ($LASTEXITCODE -eq 0) {
    Write-Host "OK" -ForegroundColor Green
} else {
    Write-Host "Ya existe, actualizando..." -ForegroundColor Yellow
    git remote set-url origin $repoURL
}

Write-Host "[2/2] Subiendo a GitHub..." -ForegroundColor Yellow
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host "  EXITO - CODIGO EN GITHUB" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Tu codigo esta en: $repoURL" -ForegroundColor White
    Write-Host ""
    Write-Host "SIGUIENTE PASO: Desplegar en Easypanel" -ForegroundColor Yellow
    Write-Host "Ve a tu panel de Easypanel y sigue las instrucciones" -ForegroundColor White
} else {
    Write-Host ""
    Write-Host "Error al subir. Verifica:" -ForegroundColor Red
    Write-Host "1. La URL es correcta" -ForegroundColor White
    Write-Host "2. Tienes permisos en el repositorio" -ForegroundColor White
    Write-Host "3. Estas autenticado en Git" -ForegroundColor White
}

Write-Host ""
