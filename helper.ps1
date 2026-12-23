$encoding = New-Object System.Text.UTF8Encoding $false
function Save-UTF8($path, $content) {
    [System.IO.File]::WriteAllText($path, $content.Trim(), $encoding)
}
