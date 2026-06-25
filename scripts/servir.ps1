param([int]$Port = 8765)

$root = $PSScriptRoot
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://127.0.0.1:$Port/")
$listener.Start()

Write-Host ""
Write-Host "  Dashboard KPI IMH"
Write-Host "  http://127.0.0.1:$Port/"
Write-Host ""
Write-Host "  Deje esta ventana abierta. Ctrl+C para cerrar."
Write-Host ""

Start-Process "http://127.0.0.1:$Port/"

function Get-MimeType([string]$path) {
  switch ([IO.Path]::GetExtension($path).ToLower()) {
    ".html" { "text/html; charset=utf-8" }
    ".js"   { "application/javascript; charset=utf-8" }
    ".css"  { "text/css; charset=utf-8" }
    ".json" { "application/json; charset=utf-8" }
    ".svg"  { "image/svg+xml" }
    ".png"  { "image/png" }
    ".ico"  { "image/x-icon" }
    default { "application/octet-stream" }
  }
}

try {
  while ($listener.IsListening) {
    $context = $listener.GetContext()
    $request = $context.Request
    $response = $context.Response

    $relative = [Uri]::UnescapeDataString($request.Url.LocalPath.TrimStart("/"))
    if ([string]::IsNullOrWhiteSpace($relative)) {
      $relative = "index.html"
    }

    $file = Join-Path $root ($relative -replace "/", "\")
    $resolved = [IO.Path]::GetFullPath($file)
    $rootResolved = [IO.Path]::GetFullPath($root)

    if (-not $resolved.StartsWith($rootResolved, [StringComparison]::OrdinalIgnoreCase)) {
      $response.StatusCode = 403
      $response.Close()
      continue
    }

    if (Test-Path $resolved -PathType Leaf) {
      $bytes = [IO.File]::ReadAllBytes($resolved)
      $response.StatusCode = 200
      $response.ContentType = Get-MimeType $resolved
      $response.ContentLength64 = $bytes.Length
      $response.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
      $response.StatusCode = 404
    }

    $response.Close()
  }
} finally {
  $listener.Stop()
  $listener.Close()
}
