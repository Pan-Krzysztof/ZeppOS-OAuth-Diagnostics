// Trzy niezależne próby Zepp Auth. Bez wymiany kodu na token.
import { opcje, odczytaj } from './parametry.js'

AppSettingsPage({
  build({ settingsStorage: magazyn }) {
    const sekcja = element => View({style: {padding: '10px 0', display: 'block'}}, [element])
    const opis = tekst => sekcja(Text({paragraph: true, style: {fontSize: '15px', lineHeight: '22px', wordBreak: 'normal'}}, tekst))
    const wynik = JSON.parse(magazyn.getItem('analizaV2') || '[]')
    const przycisk = (numer, tytul) => sekcja(Auth({
      ...opcje(numer), title: tytul, label: 'Otwórz próbę ' + numer,
      onReturn: () => magazyn.setItem('analizaV2', JSON.stringify(['Powrót do Zepp bez wymiany kodu.']))
    }))
    return View({ style: {padding: '16px'} }, [
      sekcja(Text({bold: true}, 'Test OAuth 0.0.2 • 48 mm')),
      opis('Nie loguj się. Błędy są oczekiwane. Zacznij od próby 3.'),
      przycisk(3, '3. Adres generowany przez Zepp'),
      opis('Strona zepp-test.invalid celowo nie działa. Skopiuj adres z Chrome i wklej poniżej.'),
      sekcja(TextInput({label: 'Sprawdź adres lokalnie', onChange: adres =>
        magazyn.setItem('analizaV2', JSON.stringify(odczytaj(adres))) })),
      ...wynik.map(linia => sekcja(Text({paragraph: true, style: {fontSize: '15px', wordBreak: 'break-all'}}, linia))),
      sekcja(Button({label: 'Wyczyść wynik', onClick: () => magazyn.removeItem('analizaV2')})),
      opis('Porównaj komunikaty Google w dwóch kolejnych próbach.'),
      przycisk(1, '1. Google — podstawowy Auth'),
      przycisk(2, '2. Google — dodatkowe parametry')
    ])
  }
})
