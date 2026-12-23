# Rozwiązywanie problemów

| Objaw | Co sprawdzić |
| --- | --- |
| Zegarek pokazuje wyłącznie instrukcję | Otwórz ustawienia OAuth Diagnostics w Zepp na telefonie. |
| Chrome nie otwiera strony w próbie 3 | Domena `.invalid` jest celowo niedostępna. Skopiuj adres z paska przeglądarki. |
| Analizator odrzuca adres lub zgłasza brak pól | Skopiuj cały początkowy adres próby 3 razem z częścią po `?`. Nie wklejaj adresu po logowaniu. |
| Google zwraca 401 i `invalid_client` | Wynik oczekiwany dla fikcyjnego klienta. Zakończ próbę bez logowania. |
| Google zwraca 400 i informację o braku `client_id` | Sprawdź wersję w app.json. W 0.0.2 adres bazowy nie zawiera `?`, a dodatkowe opcje trafiają do `oAuthParams`. |
| Widać stary wynik | Wybierz **Wyczyść wyniki** i powtórz próbę 3. |

Do zgłoszenia problemu dołącz wersję aplikacji, model urządzenia, numer próby i zanonimizowany komunikat. Pomiń pełne adresy, tokeny i kody QR.
