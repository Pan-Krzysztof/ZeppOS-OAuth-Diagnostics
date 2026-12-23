// Dane syntetyczne. Testy nie łączą się z dostawcami.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { odczytaj,proba } from '../setting/parametry.js'
import { poprawne,domyslne,opcje } from '../setting/konfiguracja.js'
import { raport } from '../setting/raport.js'
import { zwrot } from '../setting/zwrot.js'

test('PKCE i adres Zepp',()=>{
  for (const metoda of ['plain','S256']) {
    const w=odczytaj(proba+'?state=x&code_challenge=x&code_challenge_method='+metoda+
      '&redirect_uri=https%3A%2F%2Fzepp-os.zepp.com%2Fapp-settings%2Fredirect.html')
    assert.equal(w.redirect_uri,'zepp')
    assert.equal(w.code_challenge_method,metoda)
    assert.equal(w.state,'present')
  }
})
test('odrzuć uszkodzone i powtórzone pola oraz odpowiedzi',()=>{
  for (const q of ['','client_id=%','state=x&state=y','code=x','access_token=x','nonce=x#data','state=x&error=x'])
    assert.equal(odczytaj(proba+'?'+q).request,'invalid')
  assert.equal(odczytaj('https://x.example/?state=x').request,'invalid')
})
test('nie ujawniaj wartości ani obcych adresów',()=>{
  const w=odczytaj(proba+'?client_id=ukryte&redirect_uri=https://ukryte&nonce=ukryte&prompt=ukryte')
  assert.equal(w.redirect_uri,'other')
  assert(!JSON.stringify(w).includes('ukryte'))
})
test('odrzuć obce parametry i błędne adresy',()=>{
  for (const adres of ['http://x.com','https://x.com?a=b','https://u@x.com','https://x.com/#','https://x.com/../y'])
    assert(!poprawne('authorizeUrl',adres))
  assert(!poprawne('clientSecret','x'))
  assert(!poprawne('scope','x&y'))
  assert(!poprawne('prompt','other'))
  assert.throws(()=>opcje(1,{...domyslne,clientId:''}))
})
test('próby podstawowe i rozszerzone',()=>{
  assert.equal(opcje(1,domyslne).oAuthParams,undefined)
  assert.equal(opcje(2,domyslne).oAuthParams.prompt,'consent')
  assert.equal(opcje(3,domyslne).authorizeUrl,proba)
  assert.equal(opcje(4,domyslne).requestTokenUrl,domyslne.requestTokenUrl)
})
test('filtr magazynu i zgodność wersji',()=>{
  for (const wynik of ['{','null','{"request":"valid","state":"prywatne","access_token":"prywatne"}']) {
    const r=raport({getItem:k=>k==='wynik'?wynik:'prywatne'})
    assert(!JSON.stringify(r).includes('prywatne'))
    assert.equal(r.version,JSON.parse(readFileSync('app.json')).app.version.name)
  }
})
test('odróżnij callback od tokenu i błędów',()=>{
  const f=zwrot(true,x=>x)
  assert(!f.onReturn)
  assert.equal(f.onAccessToken({error:'access_denied'}),'denied')
  assert.equal(f.onAccessToken({error:'x'}),'error')
  assert.equal(f.onAccessToken({}),'callback_only')
  assert.equal(f.onAccessToken({access_token:'x'}),'token_present')
  assert.equal(zwrot(false,x=>x).onReturn({code:'x'}),'returned')
})
test('nie łącz domyślnego Google z obcym adresem wymiany',()=>{
  assert.throws(()=>opcje(4,{...domyslne,requestTokenUrl:'https://test.example/token'}))
})
