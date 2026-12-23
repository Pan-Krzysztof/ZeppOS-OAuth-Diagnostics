// Symulacja kontraktu komponentów, bez renderowania na telefonie.
import test from 'node:test'
import assert from 'node:assert/strict'
import { proba } from '../setting/parametry.js'
let strona
globalThis.AppSettingsPage = s=>{strona=s}
globalThis.View = (_,elementy)=>elementy
for (const typ of ['Button','Auth','TextInput','Text'])
  globalThis[typ]=(opcje,tekst)=>({typ,...opcje,tekst})
await import('../setting/index.js')

test('interfejs, anulowanie, reset, język i walidacja',()=>{
  const mapa=new Map()
  const settingsStorage={getItem:k=>mapa.get(k)??null,setItem:(k,w)=>mapa.set(k,w),removeItem:k=>mapa.delete(k)}
  const widok=()=>strona.build({settingsStorage})
  const pole=label=>widok().find(e=>e.label===label)
  assert.equal(widok().filter(e=>e.typ==='Auth').length,4)
  pole('Sprawdź adres lokalnie').onChange(proba+'?client_id=ukryte')
  pole('Próba 4').onAccessToken({access_token:'ukryte'})
  assert(!JSON.stringify([...mapa]).includes('ukryte'))
  assert.equal(JSON.parse(pole('JSON').value).callback,'token_present')
  pole('Oznacz anulowanie').onClick()
  assert.equal(mapa.get('status'),'manual_cancel')
  pole('Wyczyść wyniki').onClick()
  assert.equal(mapa.size,0)
  pole('scope').onChange('openid')
  assert.equal(pole('Próba 2').scope,'openid')
  pole('authorizeUrl').onChange('http://bad.example')
  assert(!pole('Próba 1'))
  pole('Przywróć ustawienia').onClick()
  assert(pole('Próba 1'))
  pole('English').onClick()
  assert(pole('Test 3'))
  pole('Polski').onClick()
  assert(pole('Próba 3'))
})
