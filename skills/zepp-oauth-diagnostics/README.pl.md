# Zepp OAuth Diagnostics

[English](README.md) · [MIT](LICENSE)

Bezpłatna umiejętność Agent Skills do pracy lokalnej z ZeppOS-OAuth-Diagnostics 0.1.0. Porównuje przefiltrowane raporty, pomaga interpretować PKCE i błędy HTTP oraz planować dalsze badania. Symulacje i klasyfikacja ręczna działają bez zegarka. Wygląd i rzeczywiste powroty wymagają osobnych testów na urządzeniu.

## Instalacja

Skopiuj cały folder pod nazwą `zepp-oauth-diagnostics` do katalogu umiejętności agenta, np. `~/.agents/skills/` dla Codexa lub `~/.claude/skills/` dla Claude Code. Przeładuj agenta i wybierz umiejętność po nazwie. To proponowane lokalizacje. Zgodność z klientami nie była testowana. Do pracy w terminalu wystarczy wejść do skopiowanego folderu. Użyj Node.js 26 bez instalowania pakietów.

## Najpierw lokalne filtrowanie

Uruchom filtr samodzielnie w prywatnym terminalu przed użyciem AI. Trzymaj wejście poza przestrzenią roboczą agenta. Udostępniaj tylko sprawdzony wynik JSON. Nie wklejaj adresów OAuth, kodów, tokenów, sekretów, wartości state, nonce ani weryfikatora PKCE, kodów QR, danych konta ani zawartości środowiska. Nie wpisuj ich również do narzędzia. Sieć i logowanie są zbędne. Filtr nie cofnie przesłania danych modelowi.

```sh
node scripts/analiza.mjs synthetic examples/raport.json
node scripts/analiza.mjs synthetic examples/400.json examples/401.json
```

Przykład ręcznej klasyfikacji na fikcyjnych danych
```json
{"manual":1,"http":400,"reason":"missing_client_id","trial":"1"}
```

Drugie polecenie zwraca w changes taki wpis
```json
{"from":1,"to":2,"fields":["http","reason","trial"]}
```

Przy własnych danych zamień synthetic na report dla przefiltrowanego JSON aplikacji (schemat 1, wersja 0.1.0, trex3pro-48mm), manual dla ręcznej klasyfikacji lub historical dla wcześniejszych obserwacji. Podaj ścieżki do 1–20 lokalnych plików JSON, każdy z jednym płaskim obiektem UTF-8 do 4096 bajtów. W serii użyj jednego źródła. Dla starszych wersji sklasyfikuj HTTP ręcznie i wybierz historical. Starsze schematy aplikacji nie są obsługiwane.

Wszystkie pola ręczne są wymagane. Wpisz manual jako liczbę 1, http jako liczbę 400 lub 401, reason jako missing_client_id, invalid_client lub unknown, a trial jako tekst 1–4 lub unknown. Format aplikacji pokazuje [przykład](examples/raport.json). Przy request równym invalid lub not_tested pomiń dziewięć pól po refresh. Kolejność nie ma znaczenia.

Przekieruj standardowe wyjście do nowego prywatnego pliku, aby zapisać raport JSON. Wyniki zawierają obserwacje, hipotezy i kolejne kroki. Porównanie wskazuje różne pola kolejnych wierszy. Null oznacza różne formaty. REJECTED na wyjściu błędów i kod 1 oznaczają odrzucenie całej serii. Sprawdź lokalnie pisownię, typy, wersję i [dozwolone wartości](scripts/walidacja.mjs). Nie wysyłaj odrzuconych plików.

## Testy i interpretacja

W skopiowanym folderze wykonaj `node --test tests/*.mjs`. Używaj tylko fikcyjnych danych. Poproś agenta o porównanie wbudowanych przykładów i oddzielenie obserwacji od hipotez. Zobacz [zasady interpretacji](references/diagnostics.md). Obecność parametru nie dowodzi weryfikacji, powrót nie potwierdza logowania, a wykrycie S256 nie potwierdza obsługi przez platformę. Historyczne wyniki nie potwierdzają działania 0.1.0. Narzędzie nie wykonuje operacji na tokenach.
