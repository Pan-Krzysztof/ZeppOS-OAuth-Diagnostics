// Oba warianty raportu aplikacji i niezależny format ręczny.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { sprawdz } from '../scripts/walidacja.mjs'

const wzor = JSON.parse(readFileSync(new URL('../examples/raport.json',import.meta.url)))
const sprawdzObiekt = dane => sprawdz(JSON.stringify(dane))

test('pełny raport i warianty skrócone',()=>{
  assert.deepEqual(sprawdzObiekt(wzor),wzor)
  for(const request of ['invalid','not_tested']) {
    const dane = {...Object.fromEntries(Object.entries(wzor).slice(0,7)),request}
    assert.deepEqual(sprawdzObiekt(dane),dane)
    assert.throws(()=>sprawdzObiekt({...wzor,request}))
  }
})
test('każde wymagane pole i typ',()=>{
  for(const klucz of Object.keys(wzor)) {
    assert.throws(()=>sprawdzObiekt({...wzor,[klucz]:undefined}))
    for(const zle of ['unknown-value',null,[],{},true]) {
      assert.throws(()=>sprawdzObiekt({...wzor,[klucz]:zle}))
    }
  }
})
test('wersja schematu, wersja aplikacji i cel',()=>{
  for(const pola of [{schema:2},{schema:'1'},{version:'0.0.2'},{target:'other'}])
    assert.throws(()=>sprawdzObiekt({...wzor,...pola}))
})
test('nie zaokrąglaj nieobsługiwanej wersji do schematu 1',()=>{
  const tekst = JSON.stringify(wzor).replace('"schema":1','"schema":1.00000000000000001')
  assert.throws(()=>sprawdz(tekst))
})
test('format ręczny nie rozszerza raportu aplikacji',()=>{
  const dane = {manual:1,http:401,reason:'unknown',trial:'unknown'}
  assert.deepEqual(sprawdzObiekt(dane),dane)
  for(const zle of [{...dane,http:200},{...dane,trial:1},{...wzor,http:400}])
    assert.throws(()=>sprawdzObiekt(zle))
})
