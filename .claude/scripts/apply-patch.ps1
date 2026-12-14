<#
.SYNOPSIS
  Applies a gzip+base64 encoded git patch to the working tree (no staging, no commit).

.DESCRIPTION
  Decodes -B64Path (base64 of a gzip'd patch), verifies its SHA-256, runs
  `git apply --check` and `git apply`, deletes only its own .b64/.patch files,
  then runs `npm run build` and `npm run lint` unless -NoBuild is given.

.EXAMPLE
  powershell -File .claude/scripts/apply-patch.ps1 -B64Path .claude/tmp/foo.b64 -Sha256 <hash>
#>
[CmdletBinding()]
param(
  [Parameter(Mandatory = $true)][string]$B64Path,
  [Parameter(Mandatory = $true)][string]$Sha256,
  [switch]$NoBuild
)

$ErrorActionPreference = 'Stop'
$repoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..\..')).Path
Set-Location $repoRoot

# git may not be on PATH on this PC; fall back to GitHub Desktop's bundled git.
$git = (Get-Command git -ErrorAction SilentlyContinue).Source
if (-not $git) {
  $git = Get-ChildItem "$env:LOCALAPPDATA\GitHubDesktop" -Recurse -Filter git.exe -ErrorAction SilentlyContinue |
    Where-Object { $_.FullName -match '\\cmd\\git\.exe$' } |
    Sort-Object FullName -Descending |
    Select-Object -First 1 -ExpandProperty FullName
}
if (-not $git) { throw 'git not found (PATH or GitHub Desktop).' }

$b64Full = (Resolve-Path $B64Path).Path
$patchPath = [IO.Path]::ChangeExtension($b64Full, '.patch')

# Decode base64 -> gunzip -> .patch
$bytes = [Convert]::FromBase64String(([IO.File]::ReadAllText($b64Full)).Trim())
$in = New-Object IO.MemoryStream(, $bytes)
$gz = New-Object IO.Compression.GzipStream($in, [IO.Compression.CompressionMode]::Decompress)
$out = [IO.File]::Create($patchPath)
try { $gz.CopyTo($out) } finally { $out.Close(); $gz.Close(); $in.Close() }

$actual = (Get-FileHash $patchPath -Algorithm SHA256).Hash
if ($actual -ine $Sha256) { throw "SHA-256 mismatch: expected $Sha256, got $actual. Patch not applied." }
Write-Host "SHA-256 OK"

& $git apply --check $patchPath
if ($LASTEXITCODE -ne 0) { throw "git apply --check failed (exit $LASTEXITCODE). Nothing applied." }
& $git apply $patchPath
if ($LASTEXITCODE -ne 0) { throw "git apply failed (exit $LASTEXITCODE)." }
Write-Host "Patch applied (working tree only)."

[IO.File]::Delete($b64Full)
[IO.File]::Delete($patchPath)

if (-not $NoBuild) {
  npm run build
  if ($LASTEXITCODE -ne 0) { throw "npm run build failed (exit $LASTEXITCODE)." }
  npm run lint
  if ($LASTEXITCODE -ne 0) { throw "npm run lint failed (exit $LASTEXITCODE)." }
  Write-Host "Build and lint OK."
}
