Add-Type -AssemblyName System.Drawing
$width = 1200
$height = 630
$bitmap = [System.Drawing.Bitmap]::new($width, $height)
$graphics = [System.Drawing.Graphics]::FromImage($bitmap)
$graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
$background = [System.Drawing.SolidBrush]::new([System.Drawing.ColorTranslator]::FromHtml('#F7F8FF'))
$ink = [System.Drawing.SolidBrush]::new([System.Drawing.ColorTranslator]::FromHtml('#182447'))
$muted = [System.Drawing.SolidBrush]::new([System.Drawing.ColorTranslator]::FromHtml('#687590'))
$accent = [System.Drawing.SolidBrush]::new([System.Drawing.ColorTranslator]::FromHtml('#4A5BD3'))
$soft = [System.Drawing.SolidBrush]::new([System.Drawing.ColorTranslator]::FromHtml('#E8EBFF'))
$white = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::White)
$line = [System.Drawing.Pen]::new([System.Drawing.ColorTranslator]::FromHtml('#C6CEF1'), 3)
$small = [System.Drawing.Font]::new('Segoe UI', 16, [System.Drawing.FontStyle]::Bold)
$heading = [System.Drawing.Font]::new('Segoe UI', 48, [System.Drawing.FontStyle]::Bold)
$subheading = [System.Drawing.Font]::new('Segoe UI', 24, [System.Drawing.FontStyle]::Regular)
$core = [System.Drawing.Font]::new('Segoe UI', 60, [System.Drawing.FontStyle]::Bold)
try {
    $graphics.FillRectangle($background, 0, 0, $width, $height)
    $graphics.DrawString('HARSHAL AI  /  ENGINEERING PORTFOLIO', $small, $accent, 75, 65)
    $graphics.DrawString('Intelligent ideas.', $heading, $ink, 70, 160)
    $graphics.DrawString('Made to be explored.', $heading, $accent, 70, 240)
    $graphics.DrawString('15 interactive AI engineering prototypes', $subheading, $muted, 76, 370)
    $graphics.DrawString('BANKING   /   AI PLATFORMS   /   INDUSTRY', $small, $muted, 76, 475)
    $graphics.FillEllipse($soft, 800, 125, 310, 310)
    $graphics.DrawEllipse($line, 775, 100, 360, 360)
    $graphics.FillEllipse($accent, 865, 190, 180, 180)
    $graphics.DrawString('AI', $core, $white, 888, 222)
    $output = Join-Path (Split-Path $PSScriptRoot -Parent) 'social-preview.png'
    $bitmap.Save($output, [System.Drawing.Imaging.ImageFormat]::Png)
    Write-Output 'Created social-preview.png (1200 x 630).'
} finally {
    $graphics.Dispose(); $bitmap.Dispose(); $background.Dispose(); $ink.Dispose(); $muted.Dispose(); $accent.Dispose(); $soft.Dispose(); $white.Dispose(); $line.Dispose(); $small.Dispose(); $heading.Dispose(); $subheading.Dispose(); $core.Dispose()
}
