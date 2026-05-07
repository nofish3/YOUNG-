param(
  [int]$Port = 8001
)

$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot

Write-Host "[YOUNG API] 启动中: http://127.0.0.1:$Port"
py -3 -m uvicorn app.main:app --host 127.0.0.1 --port $Port --reload
