param([switch]$AI)
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
if (Test-Path .\node-v22.16.0-win-x64\node.exe) { $env:Path="$PWD\node-v22.16.0-win-x64;$env:Path" }
if (!(Test-Path .venv\Scripts\python.exe)) { python -m venv .venv }
$python = '.\.venv\Scripts\python.exe'
& $python -m pip install -r requirements.txt
if ($LASTEXITCODE) { throw 'Base installation failed' }
if ($AI) {
    & $python -m pip install -r ai_engine/requirements.txt
    if ($LASTEXITCODE) { throw 'AI installation failed' }
}
npm.cmd ci
if ($LASTEXITCODE) { throw 'Node dependencies failed' }
npm.cmd run build
if ($LASTEXITCODE) { throw 'Build failed' }
& $python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000
