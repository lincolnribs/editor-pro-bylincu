@echo off
chcp 65001 >nul
setlocal
title Atualizar Editor Pro
echo.
echo  Atualizando o Editor Pro...
echo.

rem --- acha o claude (terminal ou o que vem com o app do Claude) ---
set "CL="
for /f "delims=" %%i in ('where claude 2^>nul') do if not defined CL set "CL=%%i"
if not defined CL for /f "delims=" %%i in ('dir /s /b /o-d "%LOCALAPPDATA%\Claude-Data\claude.exe" 2^>nul') do set "CL=%%i"
if not defined CL for /f "delims=" %%i in ('dir /s /b /o-d "%APPDATA%\Claude\claude-code\claude.exe" 2^>nul') do set "CL=%%i"
if not defined CL for /f "delims=" %%i in ('dir /s /b /o-d "%LOCALAPPDATA%\AnthropicClaude\claude.exe" 2^>nul') do set "CL=%%i"
if not defined CL (
  echo  Nao achei o Claude neste computador.
  echo  Abra o Claude e escreva: atualiza o Editor Pro https://github.com/lincolnribs/editor-pro-bylincu
  goto fim
)

rem --- se o marketplace for uma pasta local (clone do repositorio), puxa as novidades do GitHub ---
set "PASTA="
for /f "delims=" %%p in ('powershell -NoProfile -Command "$f=Join-Path $env:USERPROFILE '.claude\plugins\known_marketplaces.json'; if(Test-Path $f){$m=(Get-Content $f -Raw|ConvertFrom-Json).bylincu; if($m -and $m.source.source -eq 'directory'){$m.source.path}}"') do set "PASTA=%%p"
if defined PASTA (
  echo  Pasta local: %PASTA%
  git -C "%PASTA%" pull --ff-only
)

rem --- atualiza o marketplace; se nao existir, adiciona ---
"%CL%" plugin marketplace update bylincu
if errorlevel 1 (
  "%CL%" plugin marketplace add lincolnribs/editor-pro-bylincu
  "%CL%" plugin install editor-pro@bylincu
)

"%CL%" plugin update editor-pro@bylincu
rem O Editor Pro Motion entrou no Editor Pro (0.5.0): remove o plugin antigo para as skills nao aparecerem em dobro
"%CL%" plugin uninstall editor-pro-motion@bylincu >nul 2>nul

echo.
echo  Pronto. Feche e abra o Claude de novo para usar a versao nova.

:fim
echo.
pause
