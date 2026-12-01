$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

$root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$dest = Join-Path $root 'portfolio-source.zip'
if (Test-Path -LiteralPath $dest) { Remove-Item -LiteralPath $dest -Force }

$include = @(
  'src', 'public', 'scripts', 'tests',
  'index.html', 'package.json', 'bun.lock', 'tsconfig.json',
  'vite.config.ts', 'wrangler.jsonc', 'deploy.json', 'README.md', '.gitignore'
)

# skip build output, dependencies and local state even if nested
$skip = '\\(node_modules|dist|\.git|\.wrangler|\.freebuff)\\'

$files = New-Object System.Collections.ArrayList
foreach ($item in $include) {
  $full = Join-Path $root $item
  if (-not (Test-Path -LiteralPath $full)) { continue }
  if (Test-Path -LiteralPath $full -PathType Container) {
    Get-ChildItem -LiteralPath $full -Recurse -File -Force |
      Where-Object { $_.FullName -notmatch $skip } |
      ForEach-Object { [void]$files.Add($_) }
  } else {
    [void]$files.Add((Get-Item -LiteralPath $full))
  }
}

# a fixed timestamp avoids Compress-Archive / .NET rejecting odd file dates
$stamp = [DateTimeOffset]::new([datetime]::new(2026, 1, 1, 0, 0, 0, [System.DateTimeKind]::Unspecified))

$fs = [System.IO.File]::Open($dest, [System.IO.FileMode]::Create)
$archive = New-Object System.IO.Compression.ZipArchive($fs, [System.IO.Compression.ZipArchiveMode]::Create)
try {
  foreach ($f in $files) {
    $rel = $f.FullName.Substring($root.Length + 1).Replace('\', '/')
    $entry = $archive.CreateEntry($rel, [System.IO.Compression.CompressionLevel]::Optimal)
    $entry.LastWriteTime = $stamp
    $input = [System.IO.File]::OpenRead($f.FullName)
    try {
      $output = $entry.Open()
      try { $input.CopyTo($output) } finally { $output.Dispose() }
    } finally { $input.Dispose() }
  }
} finally {
  $archive.Dispose()
  $fs.Dispose()
}

$zip = Get-Item -LiteralPath $dest
$count = [System.IO.Compression.ZipFile]::OpenRead($dest).Entries.Count
Write-Output ("ZIP:  " + $zip.FullName)
Write-Output ("SIZE: " + [math]::Round($zip.Length / 1MB, 2) + " MB")
Write-Output ("FILES: " + $count)
