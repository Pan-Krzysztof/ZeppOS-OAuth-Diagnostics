// Test bez prawdziwego klienta, zapisu pełnego adresu i wymiany kodu na token.
import { odczytaj } from './parametry.js'
AppSettingsPage({
  build({ settingsStorage: magazyn }) {
    return View({ style: { padding: '18px' } }, [
      Text({ bold: true }, 'Test OAuth • 48 mm'),
      Text({ paragraph: true }, 'Oczekiwany jest błąd Google. Nie loguj się i nie udzielaj zgody. Sprawdź szczegóły błędu oraz pasek adresu.'),
      Auth({
        title: 'Test OAuth',
        label: 'Diagnostyka OAuth',
        authorizeUrl: 'https://accounts.google.com/o/oauth2/v2/auth?access_type=offline&prompt=consent',
        clientId: '000000000000-zepp-diagnostic-invalid.apps.googleusercontent.com',
        scope: 'https://www.googleapis.com/auth/tasks',
        pkce: true,
        onReturn: () => magazyn.setItem('wynik', 'Zakończono bez wymiany kodu.')
      }),
      Text({ paragraph: true }, 'Opcjonalnie wklej poniżej tylko początkowy adres żądania Google. Nie wklejaj adresu po zalogowaniu.'),
      TextInput({
        label: 'Sprawdź adres lokalnie',
        onChange: adres => magazyn.setItem('wynik', odczytaj(adres))
      }),
      Text({ style: { wordBreak: 'break-all', whiteSpace: 'pre-wrap' } }, magazyn.getItem('wynik') || ''),
      Button({ label: 'Wyczyść wynik', onClick: () => magazyn.removeItem('wynik') })
    ])
  }
})

