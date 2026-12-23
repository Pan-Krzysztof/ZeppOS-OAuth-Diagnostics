// Zarezerwowana domena pozwala obejrzeć adres bez działającej strony docelowej.
export const proba = 'https://zepp-test.invalid/oauth'
export const google = 'https://accounts.google.com/o/oauth2/v2/auth'
export const dodatkowe = { access_type: 'offline', prompt: 'consent' }

export function opcje(numer) {
  return {
    authorizeUrl: numer === 3 ? proba : google,
    clientId: '000000000000-zepp-diagnostic-invalid.apps.googleusercontent.com',
    scope: 'https://www.googleapis.com/auth/tasks',
    pkce: true,
    ...(numer === 1 ? {} : { oAuthParams: { ...dodatkowe } })
  }
}

// Wynik nie zawiera pełnego URL, kodu, identyfikatora klienta ani wartości PKCE.
export function odczytaj(adres) {
  const tekst = String(adres || '').trim().split('#')[0]
  const i = tekst.indexOf('?')
  const baza = i < 0 ? tekst : tekst.slice(0, i)
  if (![proba, google, 'https://accounts.google.com/o/oauth2/auth'].includes(baza)) {
    return ['To nie jest początkowy adres testu. Skopiuj adres z próby 3.']
  }
  const klucze = ['redirect_uri','client_id','response_type','access_type','prompt','code_challenge','code_challenge_method']
  const pola = {}
  for (const para of (i < 0 ? '' : tekst.slice(i+1)).split('&')) {
    const j = para.indexOf('=')
    const klucz = para.slice(0,j)
    if (j < 1 || !klucze.includes(klucz)) continue
    let wartosc
    try { wartosc = decodeURIComponent(para.slice(j+1).replace(/\+/g,' ')) }
    catch (blad) { return ['Niepełny adres. Skopiuj go ponownie.'] }
    if (!wartosc) pola[klucz] = 'pusty'
    else if (klucz === 'redirect_uri') {
      const cel = wartosc.split(/[?#]/)[0]
      pola[klucz] = /^[a-z][a-z0-9+.-]*:\/[^@\s]{0,300}$/i.test(cel) ? cel : 'niestandardowy format'
    } else if (['access_type','response_type','prompt','code_challenge_method'].includes(klucz) &&
      /^(offline|online|code|token|consent|select_account|S256|plain)$/.test(wartosc)) pola[klucz] = wartosc
    else pola[klucz] = 'obecny'
  }
  return klucze.map(k => k + ': ' + (pola[k] || 'brak'))
}
