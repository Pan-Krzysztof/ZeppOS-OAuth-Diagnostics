# Raport JSON i tekst

Obie postacie pokazują te same pola. Zaznacz tekst w polu JSON, jeśli aplikacja na to pozwala. Nie ma automatycznego wysyłania, zapisu do pliku ani dostępu do schowka. Edycja pola nie zmienia danych źródłowych.

- schema oznacza wersję formatu, version wersję narzędzia, target urządzenie docelowe z konfiguracji.
- request opisuje wklejony adres. valid oznacza rozpoznany format z co najmniej jednym znanym polem. Nie gwarantuje kompletności ani poprawności OAuth.
- present, empty, missing i other oznaczają obecność, pustą wartość, brak pola i wartość spoza listy.
- callback_test i callback dotyczą ostatniego powrotu niezależnie od wklejonego adresu. manual_cancel to ręczna adnotacja. not_observed oznacza brak obserwacji.
- refresh pozostaje not_tested na telefonie. Wynik skryptu Desktop jest niezależny.

Przed zmianą dostawcy zakończ poprzednią próbę. Wyczyść wyniki przed nową próbą. [Tabela zgodności](Zgodnosc.md).
