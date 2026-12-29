// Sprawdzamy wybór hipotez, osobne źródła i porównania.
import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { diagnoza,porownaj } from '../scripts/diagnostyka.mjs'
import { readFileSync } from 'node:fs'

const katalog = new URL('../',import.meta.url)
const wzor = JSON.parse(readFileSync(new URL('examples/raport.json',katalog)))
test('400 i 401 prowadzą do innych hipotez i sprawdzeń',()=>{
  const wynik = JSON.parse(execFileSync(process.execPath,['scripts/analiza.mjs','synthetic',
    'examples/400.json','examples/401.json'],{cwd:katalog}))
  assert.equal(wynik.source,'synthetic')
  const [a,b]=wynik.results
  assert.match(a.hypotheses[0],/request/)
  assert.match(b.hypotheses[0],/Client/)
  assert.notDeepEqual(a.next_steps,b.next_steps)
  assert.deepEqual(wynik.changes[0].fields,['http','reason','trial'])
})
test('S256 nie potwierdza generowania, a token nie przesądza o logowaniu',()=>{
  const wynik = diagnoza({...wzor,code_challenge_method:'S256',callback:'token_present'})
  assert(wynik.next_steps.some(k=>k.includes('Verify generation')))
  assert(!('authenticated' in wynik))
  assert.equal(wynik.observations.refresh,'not_tested')
  assert(diagnoza({...wzor,code_challenge:'missing'}).hypotheses.length)
})
test('kilka prób i nieporównywalne formaty',()=>{
  const zmiany=porownaj([wzor,wzor,{...wzor,state:'missing'},{manual:1}])
  assert.deepEqual(zmiany.map(z=>z.fields),[[],['state'],null])
})
test('brak obserwacji nie oznacza odmowy',()=>{
  const wynik=diagnoza({...wzor,request:'not_tested'})
  assert.equal(wynik.hypotheses.length,0)
  assert(wynik.next_steps.some(k=>k.includes('device')))
})
