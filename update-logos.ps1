$files = @(
    "about.html", "services.html", "free-quote.html", "contact.html", 
    "colours.html", "404.html", "new-roofs.html", "roof-replacement.html",
    "fascia-capping.html", "guttering-systems.html", "downpipes.html",
    "leaf-guard.html", "wall-cladding.html", "polycarbonate-roofing.html",
    "insulation.html"
)

# Header logo replacement pattern 1 (with aria-label)
$headerOld1 = '<a href="/" class="site-logo" aria-label="Select Roofing + Guttering Home">
        <div class="site-logo__icon">SR</div>
        <div class="site-logo__text">Select<span>Roofing</span></div>
      </a>'

$headerNew1 = '<a href="/" class="site-logo" aria-label="Select Roofing + Guttering Home">
        <img src="images/logo.png" alt="Select Roofing + Guttering" style="height:42px;width:auto;" width="160" height="42">
        <div class="site-logo__text">Select<span>Roofing</span></div>
      </a>'

# Footer logo replacement
$footerOld = '<div class="site-footer__logo">
            <div class="site-footer__logo-icon">SR</div>
            Select<span style="color:var(--color-accent);">Roofing</span>
          </div>'

$footerNew = '<div class="site-footer__logo">
            <img src="images/logo.png" alt="Select Roofing + Guttering" style="height:40px;width:auto;filter:brightness(10);" width="160" height="40">
          </div>'

foreach ($file in $files) {
    $path = "C:\open code projects\select roofing\$file"
    if (Test-Path $path) {
        $content = Get-Content $path -Raw
        $changed = $false
        
        if ($content.Contains("site-logo__icon") -and $content.Contains("Select<span>Roofing</span></div>")) {
            $content = $content -replace [regex]::Escape('<div class="site-logo__icon">SR</div>
        <div class="site-logo__text">Select<span>Roofing</span></div>'), '<img src="images/logo.png" alt="Select Roofing + Guttering" style="height:42px;width:auto;" width="160" height="42">
        <div class="site-logo__text">Select<span>Roofing</span></div>'
            $changed = $true
        }
        
        if ($content.Contains("site-footer__logo-icon")) {
            $content = $content -replace [regex]::Escape('<div class="site-footer__logo-icon">SR</div>
            Select<span style="color:var(--color-accent);">Roofing</span>'), '<img src="images/logo.png" alt="Select Roofing + Guttering" style="height:40px;width:auto;filter:brightness(10);" width="160" height="40">'
            $changed = $true
        }
        
        if ($changed) {
            Set-Content $path $content -NoNewline
            Write-Host "Updated: $file"
        }
    }
}

Write-Host "Done updating logos."
