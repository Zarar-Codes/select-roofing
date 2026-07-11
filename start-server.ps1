# Start Python HTTP server for Select Roofing website
$port = 8080
Write-Host "Starting Select Roofing website on http://localhost:$port"
Write-Host "Press Ctrl+C to stop the server"
python -m http.server $port
