# Izolowana kompilacja chroni paczkę przed dołączeniem plików roboczych.
param([switch]$Podglad)
$ErrorActionPreference = 'Stop'
$zeus = (Get-Command zeus.cmd -ErrorAction SilentlyContinue).Source
if (!$zeus) { $zeus = "$env:LOCALAPPDATA\Zepp-Developer-Tools\node_modules\.bin\zeus.cmd" }
$katalog = Join-Path ([IO.Path]::GetTempPath()) ('zepp-' + [guid]::NewGuid())
$pliki = @('app.js','app.json','page/index.js','assets/trex3pro-48mm/icon.png',
    'setting/index.js','setting/konfiguracja.js','setting/parametry.js',
    'setting/raport.js','setting/zwrot.js')
foreach ($plik in $pliki) {
    $cel = Join-Path $katalog $plik
    [IO.Directory]::CreateDirectory((Split-Path $cel)) | Out-Null
    Copy-Item -LiteralPath (Join-Path $PSScriptRoot $plik) -Destination $cel
}
Push-Location -LiteralPath $katalog
try {
    if ($Podglad) {
        & $zeus preview -t 'Amazfit T-Rex 3 Pro (48mm)'
        if ($LASTEXITCODE) { throw 'Błąd podglądu Zeus' }
        return
    }
    & $zeus build
    if ($LASTEXITCODE) { throw 'Błąd kompilacji Zeus' }
    & $zeus prune --ip
    if ($LASTEXITCODE) { throw 'Błąd usuwania danych pośrednich' }
    $paczki = @(Get-ChildItem -LiteralPath dist -Filter '*.zab')
    if ($paczki.Count -ne 1) { throw 'Oczekiwano jednej paczki' }
    $wynik = Join-Path $PSScriptRoot 'dist'
    [IO.Directory]::CreateDirectory($wynik) | Out-Null
    [IO.File]::Copy($paczki[0].FullName,(Join-Path $wynik $paczki[0].Name))
} finally {
    Pop-Location
    # Usuwamy tylko utworzony przez skrypt katalog tymczasowy.
    $sciezka = (Resolve-Path -LiteralPath $katalog).Path
    if ($sciezka -eq $katalog -and (Split-Path $sciezka -Leaf) -match '^zepp-[a-f0-9-]{36}$') {
        Remove-Item -LiteralPath $sciezka -Recurse -Force
    }
}
