# Historia zmian

## 0.1.0

- Przygotowano lokalną paczkę dla T-Rex 3 Pro 48 mm. Odbiór sprzętowy pozostaje otwarty.

## 0.0.9

- Dodano testy, izolowaną kompilację i instrukcje odbioru.

## 0.0.8

- Dodano dwujęzyczny ekran zegarka i przełącznik języka ustawień.

## 0.0.7

- Dodano tekst i JSON z listą dozwolonych wartości.

## 0.0.6

- Dodano publiczne ustawienia dostawcy, walidację i reset.

## 0.0.5

- Dodano klasyfikację PKCE, adresu powrotnego, state i nonce bez kopiowania wartości.

## 0.0.4

- Rozdzielono powrót i automatyczną wymianę oraz dodano ręczne oznaczenie anulowania.

## 0.0.3

- Dodano oddzielny eksperyment Desktop i lokalny test wymiany oraz odnowienia.

## 0.0.2

- Rozdzielono adres autoryzacji i dodatkowe parametry przekazywane w `oAuthParams`.
- Dodano porównanie dwóch żądań Google i trzecią próbę z domeną testową.
- Rozszerzono lokalny analizator o obecność identyfikatora klienta i parametr `prompt`.

## 0.0.1

- Dodano ekran zegarka, próbę Zepp Auth z parametrami w adresie Google i lokalny odczyt wybranych pól.
- Zaobserwowano błąd HTTP 400 związany z brakiem `client_id`.
