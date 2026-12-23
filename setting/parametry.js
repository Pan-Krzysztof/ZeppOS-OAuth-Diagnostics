// Pokazujemy tylko dozwolone pola żądania, bez wartości PKCE, stanu i danych konta.
export function odczytaj(adres) {
  const brak = 'Nie rozpoznano adresu żądania Google. Sprawdź szczegóły błędu.'
  const dopasowanie = /^https:\/\/accounts\.google\.com\/o\/oauth2\/(?:v2\/)?auth\?([^#]+)$/.exec(adres.trim())
  if (!dopasowanie) return brak
  const pola = {}
  for (const para of dopasowanie[1].split('&')) {
    const i = para.indexOf('=')
    const klucz = para.slice(0, i)
    if (i < 1 || !['redirect_uri','response_type','access_type','code_challenge','code_challenge_method'].includes(klucz)) continue
    try {
      const wartosc = decodeURIComponent(para.slice(i+1).replace(/\+/g, ' '))
      if (klucz === 'redirect_uri') pola[klucz] = wartosc.split(/[?#]/)[0]
      else if (klucz === 'code_challenge') pola[klucz] = wartosc ? 'obecny' : 'pusty'
      else if (/^[A-Za-z0-9_ -]{1,32}$/.test(wartosc)) pola[klucz] = wartosc
    } catch (blad) { return brak }
  }
  return ['redirect_uri','response_type','access_type','code_challenge','code_challenge_method']
    .map(k => k + ': ' + (pola[k] || 'brak')).join('\n')
}
