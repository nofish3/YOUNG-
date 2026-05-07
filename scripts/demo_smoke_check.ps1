$ErrorActionPreference = "Stop"

Write-Host "== YOUNG生派 演示冒烟检查 ==" -ForegroundColor Cyan

Write-Host "`n[1/4] 检查 Python 可用性..." -ForegroundColor Yellow
python --version

Write-Host "`n[2/4] 检查后端健康接口..." -ForegroundColor Yellow
$health = Invoke-RestMethod -Uri "http://127.0.0.1:8000/healthz" -Method Get
$health | ConvertTo-Json -Depth 5

Write-Host "`n[3/4] 检查后端文档地址..." -ForegroundColor Yellow
$docs = Invoke-WebRequest -Uri "http://127.0.0.1:8000/docs" -UseBasicParsing
Write-Host "docs status: $($docs.StatusCode)"

Write-Host "`n[4/4] 检查前端首页地址..." -ForegroundColor Yellow
$front = Invoke-WebRequest -Uri "http://127.0.0.1:5173" -UseBasicParsing
Write-Host "frontend status: $($front.StatusCode)"

Write-Host "`n✅ 基础冒烟检查完成" -ForegroundColor Green

