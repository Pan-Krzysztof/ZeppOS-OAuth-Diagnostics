// Osobny eksperyment Desktop. Wynik zawiera tylko kategorie odpowiedzi.
import { rozpocznij } from './powrot.mjs'

export async function sprawdz(proba, klient, wyslij = fetch) {
  async function post(pola) {
    const wynik = await wyslij('https://oauth2.googleapis.com/token', {
      method:'POST', redirect:'error', signal:AbortSignal.timeout(15000),
      body:new URLSearchParams({...klient,...pola})
    })
    return wynik.ok ? await wynik.json() : {}
  }
  const dane = await post({grant_type:'authorization_code',code:await proba.kod,
    redirect_uri:proba.adres,code_verifier:proba.weryfikator})
  if (!dane.access_token) return 'Brak tokenu dostępu'
  if (!dane.refresh_token) return 'Wymiana OK, brak tokenu odświeżającego'
  const nowe = await post({grant_type:'refresh_token',refresh_token:dane.refresh_token})
  return nowe.access_token ? 'Wymiana i odnowienie OK' : 'Wymiana OK, odnowienie nieudane'
}

if (import.meta.main) {
  const { GOOGLE_CLIENT_ID:client_id, GOOGLE_CLIENT_SECRET:client_secret } = process.env
  if (!client_id || !client_secret) {
    console.error('Brak konfiguracji klienta Desktop')
    process.exitCode = 1
  } else try {
    const proba = await rozpocznij(client_id)
    console.log('Otwórz lokalnie. Nie udostępniaj adresu.', proba.url.href)
    console.log(await sprawdz(proba,{client_id,client_secret}))
  } catch {
    console.error('Próba przerwana. Sprawdź zgodę, połączenie i czas oczekiwania.')
    process.exitCode = 1
  }
}
