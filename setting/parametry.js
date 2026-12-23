// Adresy do prób bez logowania.
export const proba = 'https://zepp-test.invalid/oauth'
export const google = 'https://accounts.google.com/o/oauth2/v2/auth'
export const dodatkowe = {access_type:'offline',prompt:'consent'}
export function opcje(n) {
  return {authorizeUrl:n === 3 ? proba : google,
    clientId:'000000000000-zepp-diagnostic-invalid.apps.googleusercontent.com',
    scope:'https://www.googleapis.com/auth/tasks',pkce:true,
    ...(n === 1 ? {} : {oAuthParams:dodatkowe})}
}

// Nigdy nie pokazuj nieznanych wartości ani adresów powrotu.
export const pola = {
  redirect_uri:['zepp','other'], client_id:['present'], response_type:['code','token'],
  access_type:['online','offline'], prompt:['consent','select_account','none','login'],
  code_challenge:['present'], code_challenge_method:['plain','S256'],
  state:['present'], nonce:['present']
}
export function odczytaj(adres, dostawca = google) {
  const tekst = String(adres || '').trim()
  const i = tekst.indexOf('?')
  if (i < 1 || tekst.length > 8192 || tekst.includes('#') ||
      ![proba,dostawca,'https://accounts.google.com/o/oauth2/auth'].includes(tekst.slice(0,i)))
    return {request:'invalid'}
  const wynik = {request:'valid'}
  try {
    for (const para of tekst.slice(i+1).split('&')) {
      const j = para.indexOf('=')
      if (j < 1) return {request:'invalid'}
      const klucz = decodeURIComponent(para.slice(0,j))
      if (['code','access_token','id_token','error','refresh_token'].includes(klucz))
        return {request:'invalid'}
      if (!Object.keys(pola).includes(klucz)) continue
      if (wynik[klucz]) return {request:'invalid'}
      const wartosc = decodeURIComponent(para.slice(j+1).replace(/\+/g,' '))
      if (!wartosc) wynik[klucz] = 'empty'
      else if (klucz === 'redirect_uri')
        wynik[klucz] = wartosc === 'https://zepp-os.zepp.com/app-settings/redirect.html' ? 'zepp' : 'other'
      else if (pola[klucz][0] === 'present') wynik[klucz] = 'present'
      else wynik[klucz] = pola[klucz].includes(wartosc) ? wartosc : 'other'
    }
  } catch { return {request:'invalid'} }
  return Object.keys(wynik).length > 1 ? wynik : {request:'invalid'}
}
