// Filtrujemy ponownie także dane pochodzące z pamięci Zepp.
import { pola } from './parametry.js'
export function raport(m) {
  let dane
  try { dane = JSON.parse(m.getItem('wynik') || '{}') } catch { dane = {} }
  const status = m.getItem('status')
  const nr = m.getItem('proba')
  const wynik = {schema:1,version:'0.0.9',target:'trex3pro-48mm',
    request:dane && ['valid','invalid'].includes(dane.request) ? dane.request : 'not_tested',
    callback_test:['1','2','3','4'].includes(nr) ? nr : 'unknown',
    callback:['returned','token_present','denied','error','callback_only','manual_cancel'].includes(status)
      ? status : 'not_observed',refresh:'not_tested'}
  if (wynik.request === 'valid') for (const k of Object.keys(pola)) {
    const w = dane[k]
    wynik[k] = pola[k].includes(w) || ['empty','other'].includes(w) ? w : 'missing'
  }
  return wynik
}
export function opis(wynik) {
  return Object.keys(wynik).map(k=>k+' = '+wynik[k]).join('\n')
}
