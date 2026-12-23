# ZeppOS-OAuth-Diagnostics

[English](#english) · [Historia zmian](CHANGELOG.md) · [MIT](LICENSE)

## Polski

Jakie parametry wysyła Zepp po naciśnięciu przycisku Auth? Wersja 0.0.2 pozwala obejrzeć początkowe żądanie OAuth 2.0 i porównać dwie konfiguracje Google. Narzędzie jest samodzielne. Nie wymaga projektu Zadania Google ani własnego serwera.

**Nie loguj się i nie udzielaj zgody.** Identyfikator klienta Google jest fikcyjny. Aplikacja nie pobiera ani nie odnawia tokenów. Numer 1874629 to tymczasowy identyfikator aplikacji Zepp, odrębny od identyfikatora klienta Google.

### Uruchomienie

Potrzebujesz Node.js, narzędzia Zeus CLI, telefonu z Zepp i Chrome oraz sparowanego Amazfit T-Rex 3 Pro (48 mm). Projekt jest przeznaczony dla Zepp OS API 3.0.0. Próby wykonano na Androidzie.

1. W katalogu głównym repozytorium wykonaj `zeus build`, aby utworzyć paczkę w `dist/`.
2. Aby zainstalować podgląd, wykonaj `zeus preview -t "Amazfit T-Rex 3 Pro (48mm)"`. Zeskanuj wygenerowany kod QR w trybie deweloperskim aplikacji Zepp.
3. Na telefonie otwórz ustawienia **Test OAuth**. Zegarek wyświetla tylko instrukcję.
4. Uruchom próbę 3. Skopiuj z Chrome początkowy adres niedostępnej strony i wklej go w pole **Sprawdź adres lokalnie**. Porównaj wynik z [obserwacjami](docs/Badania.md). Wybierz **Wyczyść wynik**.
5. Otwórz kolejno próby 1 i 2. Porównaj błędy Google. Nie udostępniaj pełnych adresów ani kodów QR.

[Przepływ OAuth](docs/OAuth.md) · [Rozwiązywanie problemów](docs/Rozwiazywanie-problemow.md)

## English

An open-source diagnostic toolkit for developers and AI agents investigating OAuth 2.0 integration in Zepp OS. Explore authorization flows, redirect URIs, PKCE behavior, and OAuth parameters through practical experiments, documented findings, and reproducible tests on Amazfit devices.

Version 0.0.2 inspects initial authorization requests. It runs independently of the Google Tasks project and needs no custom server. **Do not sign in or grant consent.** The Google client ID is deliberately invalid. The temporary Zepp app ID is 1874629. This tool does not obtain or refresh tokens.

### Quick start

Use Node.js, Zeus CLI, Zepp and Chrome on Android, and a paired Amazfit T-Rex 3 Pro (48 mm). The project targets Zepp OS API 3.0.0. The interface is in Polish.

1. Run `zeus build` from the repository root to create a package in `dist/`.
2. Run `zeus preview -t "Amazfit T-Rex 3 Pro (48mm)"` and scan the QR code in Zepp developer mode.
3. Open **Test OAuth** settings on the phone. The watch only displays instructions.
4. Start test 3. The invalid domain is intentional. Paste the initial Chrome URL into **Sprawdź adres lokalnie**. Check for an authorization code request and the PKCE method. Select **Wyczyść wynik** to clear the result.
5. Run tests 1 and 2. Both returned HTTP 401 with `invalid_client` during device testing. Never share full URLs or QR codes.

See the Polish [test notes](docs/Badania.md), [OAuth flow](docs/OAuth.md) and [troubleshooting guide](docs/Rozwiazywanie-problemow.md).
