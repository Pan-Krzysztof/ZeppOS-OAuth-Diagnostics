# Granice diagnostyki

| Mechanizm | Obserwacja | Ograniczenie |
|---|---|---|
| pkce w Zepp | W 0.0.2 zaobserwowano plain | Odczyt S256 z przykładu nie oznacza obsługi generowania S256 przez Zepp. |
| redirect_uri | zepp oznacza dokładną zgodność z adresem z 0.0.2 | other obejmuje również dodatkowe parametry. Brak dowodu uprawnień do domeny. |
| state i nonce | present oznacza obecność | Nie potwierdza weryfikacji. onReturn nie służy do logowania. |
| onReturn | returned oznacza wywołanie funkcji | Kod jest ignorowany. |
| onAccessToken | token_present wymaga rozpoznanego pola | callback_only oznacza nieznany format. Brak wywołania nie dowodzi anulowania. |
| Google Desktop | S256 i lokalny odbiornik | Wariant odrębny od Zepp. |

Jeśli dostawca wymaga sekretu, nie wpisuj go w aplikacji. Użyj odrębnego zaufanego środowiska. Nie zakładaj zgodności Google Web z adresem Zepp. Własny dostawca musi dopuszczać adres zwrotny i metodę PKCE. Nie testuj na danych produkcyjnych.
