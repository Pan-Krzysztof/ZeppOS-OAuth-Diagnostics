// Konfiguracja publiczna. Dopuszczamy wyłącznie HTTPS bez zapytania.
import { google, proba, dodatkowe } from './parametry.js'
export const domyslne = {
  authorizeUrl:google, requestTokenUrl:'https://oauth2.googleapis.com/token',
  clientId:'000000000000-zepp-diagnostic-invalid.apps.googleusercontent.com',
  scope:'https://www.googleapis.com/auth/tasks', ...dodatkowe
}
export function poprawne(k,w) {
  if (typeof w !== 'string' || w.length > 512) return false
  if (k === 'authorizeUrl' || k === 'requestTokenUrl')
    return /^https:\/\/(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}(?:\/[a-z0-9._~/-]*)?$/i.test(w) &&
      !w.includes('/.') && !w.includes('.invalid')
  if (k === 'clientId') return /^[a-zA-Z0-9._~-]{1,256}$/.test(w)
  if (k === 'scope') return /^[a-zA-Z0-9:._~/-]+( [a-zA-Z0-9:._~/-]+)*$/.test(w)
  if (k === 'prompt') return ['','consent','select_account','login','none'].includes(w)
  return k === 'access_type' && ['','offline','online'].includes(w)
}
export function ustawienia(m) {
  const dane = {}
  for (const k of Object.keys(domyslne)) {
    const w = m.getItem('cfg_'+k)
    dane[k] = w == null ? domyslne[k] : w
  }
  return dane
}
// Oba domyślne adresy Google należy zmienić razem.
export function zgodne(dane) {
  return (dane.authorizeUrl === google) === (dane.requestTokenUrl === domyslne.requestTokenUrl)
}
export function opcje(n,dane) {
  const {authorizeUrl,requestTokenUrl,clientId,scope,prompt,access_type} = dane
  if (!zgodne(dane) || !Object.keys(domyslne).every(k=>poprawne(k,dane[k]))) throw new Error('config')
  const parametry = {}
  if (prompt) parametry.prompt = prompt
  if (access_type) parametry.access_type = access_type
  return {authorizeUrl:n === 3 ? proba : authorizeUrl,clientId,scope,pkce:true,
    ...(n === 4 ? {requestTokenUrl} : {}),
    ...(n === 1 ? {} : {oAuthParams:parametry})}
}
