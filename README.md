# ZeppOS-OAuth-Diagnostics

[0.1.0](docs/Wydanie.md) · [English](#english) · [Historia zmian](CHANGELOG.md) · [MIT](LICENSE)

## Polski

Narzędzie do badania żądań Zepp Auth. Telefon obsługuje próby, zegarek wyświetla instrukcję. Repozytorium jest samodzielne. Tymczasowe App ID Zepp 1874629 jest niezależne od fikcyjnego identyfikatora klienta Google.

**Nie loguj się do Google w próbach Zepp.** Nie wpisuj sekretów. Ustawienia są zapisywane lokalnie. Dane testowe wysyłaj tylko do dostawcy pod własną kontrolą.

### Uruchomienie

Windows, PowerShell, Node.js 26 i Zeus CLI w PATH lub w lokalnym katalogu Zepp-Developer-Tools. Uruchom w katalogu repozytorium.

```powershell
node --test testy/*.mjs
.\buduj.ps1
.\buduj.ps1 -Podglad
```

Skrypt kopiuje tylko aplikację do katalogu tymczasowego. Po kompilacji usuwa pliki pośrednie z ZAB poleceniem Zeus prune i zachowuje paczkę w dist. Zwykłe zeus build w katalogu repozytorium może dołączyć kod Desktop. Podgląd uruchamia Zeus preview. Zeskanuj QR w trybie deweloperskim Zepp na telefonie sparowanym z Amazfit T-Rex 3 Pro 48 mm (API 3.0). Nie publikuj QR.

1. Otwórz ustawienia **OAuth Diagnostics** w Zepp. Wybierz próbę 3. Niedostępna strona jest zamierzona. Wklej tylko początkowy adres z Chrome do analizatora. Nie przesyłaj adresu innym osobom.
2. Porównaj próby 1 i 2. Druga dodaje parametry. Przy fikcyjnym kliencie oczekiwany jest błąd Google 401. Po każdej obserwacji wyczyść wyniki.
3. Dla własnego dostawcy zmień oba adresy HTTPS, publiczny clientId i scope. Oddziel zakresy spacjami. Wyczyść prompt i access_type, jeśli nie są obsługiwane. Sprawdź adresy ręcznie. Próba 4 pozwala Zepp wymienić kod bez sekretu. Nie zakładaj poprawnej obsługi S256 ani możliwości rejestracji domeny Zepp.
4. Odczytaj [raport](docs/Raport.md). Reset usuwa ustawienia dostawcy i wyniki. Przełącznik języka działa osobno.

[Badania](docs/Badania.md) · [OAuth](docs/OAuth.md) · [Zgodność](docs/Zgodnosc.md) · [Problemy](docs/Rozwiazywanie-problemow.md) · [Desktop](docs/Desktop.md) · [Odbiór](docs/Odbior.md)

## English

Inspect Zepp Auth requests on the phone. The watch displays instructions. Zepp app ID 1874629 is temporary. The default Google client is intentionally invalid. **Do not sign in to Google in Zepp tests or enter secrets.**

On Windows use PowerShell, Node.js 26 and Zeus CLI. Run the three commands above from the project root for tests, an isolated build and preview. Direct Zeus builds may bundle desktop sources. Scan the private preview QR in Zepp developer mode with a paired Amazfit T-Rex 3 Pro (48 mm).

Open OAuth Diagnostics settings and tap English. Run test 3 and paste only the initial URL from Chrome. The invalid domain is intentional. Compare tests 1 and 2 (extra parameters). HTTP 401 is expected with the placeholder client. Clear results between observations.

For test 4 use a controlled test provider. Replace both HTTPS endpoints, verify them, set the public client ID and space-separated scopes. Clear unsupported options. Zepp may send a code to the token endpoint. Callback presence alone does not establish authentication. Settings are stored locally. Restore defaults after testing.

The JSON field contains filtered categories. Never share raw URLs. Desktop refresh testing is separate. Current device behavior and live Google token exchange require manual validation.
