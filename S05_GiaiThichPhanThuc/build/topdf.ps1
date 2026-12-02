param([string]$Docx, [string]$Pdf)
$word = New-Object -ComObject Word.Application
$word.Visible = $false
$word.DisplayAlerts = 0
try {
    $doc = $word.Documents.Open($Docx, $false, $true)
    $total = $doc.ComputeStatistics(2)
    Write-Output "pages total: $total"
    foreach ($p in $doc.Paragraphs) {
        $style = $p.Style.NameLocal
        if ($style -like 'Heading 1*' -or $style -like 'Heading 2*' -or $style -like 'Heading 3*') {
            $pg = $p.Range.Information(3)
            $t = $p.Range.Text.Trim()
            Write-Output ("p{0}  {1}" -f $pg, $t)
        }
    }
    $doc.ExportAsFixedFormat($Pdf, 17)
    $doc.Close($false)
} finally {
    $word.Quit()
}
