# Wyniki wcześniejszych prób

Środowisko testowe obejmowało Amazfit T-Rex 3 Pro (48 mm), Zepp na Androidzie i Chrome. Użyto fikcyjnego klienta Google bez logowania. Poniższe wyniki pochodzą sprzed przeniesienia projektu.

| Wersja i próba | Konfiguracja | Obserwacja |
| --- | --- | --- |
| 0.0.1 | Dodatkowe parametry wpisane wprost do `authorizeUrl` | HTTP 400, brak `client_id`. Zepp dopisał kolejny znak `?`. |
| 0.0.2 / 1 | Czysty adres autoryzacji Google | HTTP 401, `invalid_client` |
| 0.0.2 / 2 | Ten sam adres oraz `oAuthParams` | HTTP 401, `invalid_client` |
| 0.0.2 / 3 | `https://zepp-test.invalid/oauth` oraz `oAuthParams` | Adres odczytano lokalnie z Chrome. |

## Odczyt z próby 3

| Pole | Wynik |
| --- | --- |
| redirect_uri | `https://zepp-os.zepp.com/app-settings/redirect.html` po pominięciu parametrów i fragmentu |
| client_id | obecny |
| response_type | code |
| access_type | offline |
| prompt | consent |
| code_challenge | obecny |
| code_challenge_method | plain |

Analizator pokazuje wybrane pola. Odczyt z próby 3 dotyczy domeny testowej. Dwa identyczne błędy Google nie wystarczają do porównania wszystkich parametrów prób 1 i 2.

## Otwarte pytania

Nie potwierdzono możliwości rejestracji adresu Zepp dla własnego klienta Google, wymiany kodu bez sekretu, wydania ani odnawiania tokenów. Nie sprawdzono innych modeli zegarków ani iOS.

## Późniejsze testy lokalne

Node 26 i symulacja komponentów potwierdziły obsługę formularza, filtrowanie i rozdzielenie funkcji zwrotnych. Odbiornik 127.0.0.1 pracował na prawdziwym porcie lokalnym, odpowiedzi dostawcy były syntetyczne. Sprawdzono odrzucenie obcego state, odmowę, limit czasu, błąd HTTP, brak tokenu odświeżającego i poprawną sekwencję dwóch żądań.

Nie wykonywano nowego logowania, podglądu na zegarku ani kopiowania JSON w Zepp. Historyczne wyniki 0.0.2 nie stanowią odbioru nowej wersji. [Lista prób](Odbior.md).
