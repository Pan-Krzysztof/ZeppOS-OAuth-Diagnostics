# Google Desktop

Użyj osobnego klienta typu Desktop i konta testowego. Poza repozytorium ustaw w środowisku procesu GOOGLE_CLIENT_ID i GOOGLE_CLIENT_SECRET. Nie wklejaj ich do czatu ani do ustawień Zepp. W prywatnym terminalu Node 26 wykonaj `node lokalnie/google.mjs`. Otwórz wyświetlony jednorazowy adres na tym samym komputerze. Masz 3 minuty. Nie kopiuj wyjścia do zgłoszeń.

Zakres openid służy wyłącznie do próby protokołu. Po zgodzie odbiornik 127.0.0.1 sprawdza state, a skrypt używa PKCE S256, wymienia kod i próbuje raz odnowić dostęp. Nie sprawdza to dostępu do zadań. Po próbie usuń zmienne z sesji i cofnij zgodę w koncie testowym.

Bez konta uruchom `node --test testy/lokalne.mjs`. Test symuluje odpowiedzi Google. Nie potwierdza zgodności Zepp z Google.

[Dokumentacja Google Desktop](https://developers.google.com/identity/protocols/oauth2/native-app)
