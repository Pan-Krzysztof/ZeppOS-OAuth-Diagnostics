// Odbiornik wyłącznie dla przeglądarki na tym komputerze.
import { createServer } from 'node:http'
import { randomBytes, createHash } from 'node:crypto'
import { once } from 'node:events'

export async function rozpocznij(clientId, czas = 180000) {
  const state = randomBytes(32).toString('base64url')
  const weryfikator = randomBytes(48).toString('base64url')
  const { promise, resolve, reject } = Promise.withResolvers()
  const serwer = createServer((zadanie, odpowiedz) => {
    const url = new URL('http://127.0.0.1/')
    url.search = zadanie.url.slice(zadanie.url.indexOf('?'))
    const pola = url.searchParams
    if (zadanie.method !== 'GET' || !zadanie.url.startsWith('/?') ||
        zadanie.headers.host !== adres.host || pola.get('state') !== state ||
        pola.getAll('state').length !== 1) {
      odpowiedz.writeHead(400).end('Invalid request')
      return
    }
    odpowiedz.writeHead(200, {'Cache-Control':'no-store','Referrer-Policy':'no-referrer'})
      .end('Return to the terminal.')
    if (pola.has('error') || !pola.get('code') || pola.getAll('code').length !== 1)
      reject(new Error('Brak kodu'))
    else resolve(pola.get('code'))
  })
  serwer.listen(0, '127.0.0.1')
  await once(serwer, 'listening')
  const adres = new URL('http://127.0.0.1:' + serwer.address().port)
  const timer = setTimeout(() => reject(new Error('Limit czasu')), czas)
  const kod = promise.finally(() => {
    clearTimeout(timer)
    serwer.close()
    serwer.closeAllConnections()
  })
  const url = new URL('https://accounts.google.com/o/oauth2/v2/auth')
  url.search = new URLSearchParams({
    client_id: clientId, redirect_uri: adres.href, response_type:'code', state,
    scope:'openid', access_type:'offline', prompt:'consent',
    code_challenge_method:'S256',
    code_challenge:createHash('sha256').update(weryfikator).digest('base64url')
  })
  return { url, kod, weryfikator, adres:adres.href }
}
