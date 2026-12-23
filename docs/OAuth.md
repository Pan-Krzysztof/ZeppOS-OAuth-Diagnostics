# Jak powstaje żądanie OAuth

1. Na telefonie [ekran ustawień](../setting/index.js) tworzy trzy przyciski Zepp Auth. [Funkcja opcje](../setting/parametry.js) wybiera adres i parametry dla każdej próby.
2. Zepp buduje adres autoryzacji i otwiera go w przeglądarce. Próby 1 i 2 prowadzą do Google. Próba 3 używa celowo niedostępnej domeny, aby można było obejrzeć adres.
3. W próbie 3 użytkownik wkleja początkowy adres do analizatora. Funkcja `odczytaj` wybiera znane pola. Dla identyfikatora klienta i wyzwania PKCE pokazuje tylko obecność wartości. Z adresu powrotnego usuwa parametry i fragment.
4. Ustawienia zapisują wynik pod kluczem `analizaV2`. Przycisk **Wyczyść wynik** usuwa ten wpis. Funkcja `onReturn` zapisuje jedynie komunikat o powrocie.

## Jak czytać wynik

- `redirect_uri` wskazuje miejsce, do którego dostawca ma odesłać odpowiedź.
- `response_type=code` oznacza prośbę o kod autoryzacyjny. Sam parametr nie dowodzi wydania kodu.
- PKCE wiąże żądanie autoryzacji z późniejszą wymianą kodu. W badanym żądaniu `plain` oznacza, że wyzwanie ma tę samą wartość co weryfikator. Nie publikuj adresu.
- `access_type=offline` i `prompt=consent` opisują żądanie. Nie potwierdzają uzyskania tokenu do odnowienia dostępu.

## Granice wcześniejszej analizy

W analizowanej wersji [kodu ustawień Zepp](https://zepp-os.zepp.com/app-settings/v1.0.1/app-settings.global.1767162754628.prod.js) własne `onReturn` omija standardową obsługę weryfikacji i wymiany kodu. Własny mechanizm logowania wymagałby m.in. sprawdzenia zgodności parametru `state` z rozpoczętym żądaniem. Diagnostyka nie realizuje logowania.

W analizowanym [skrypcie przekierowania](https://zepp-os.zepp.com/app-settings/redirect.global.1785317938204.prod.js) odpowiedź trafia do `zepp://auth-return`. To obserwacja z kodu konkretnej wersji. Próby urządzenia nie objęły powrotu po udanym logowaniu.

[Dokumentacja Zepp Auth](https://docs.zepp.com/docs/reference/app-settings-api/ui/auth/) · [Wyniki prób](Badania.md)
