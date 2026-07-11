$files = @(
    "about.html", "services.html", "free-quote.html", "contact.html", 
    "colours.html", "404.html", "new-roofs.html", "roof-replacement.html",
    "fascia-capping.html", "guttering-systems.html", "downpipes.html",
    "leaf-guard.html", "wall-cladding.html", "polycarbonate-roofing.html",
    "insulation.html", "index.html"
)

foreach ($file in $files) {
    $path = "C:\open code projects\select roofing\$file"
    if (Test-Path $path) {
        $content = Get-Content $path -Raw
        $changed = $false
        
        # Add loading="eager" to page-hero bg images and hero images
        if ($file -ne "index.html") {
            # Fix page-hero bg images
            $content = $content -replace '(class="page-hero__bg" loading=")lazy(")', '$1eager$2'
            $changed = $true
        }
        
        Set-Content $path $content -NoNewline
        if ($changed) { Write-Host "Fixed images: $file" }
    }
}

Write-Host "Done fixing images."
