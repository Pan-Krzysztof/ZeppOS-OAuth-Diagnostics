// Symulowana odpowiedź przeglądarki, rzeczywisty serwer pętli zwrotnej.
import test from 'node:test'
import assert from 'node:assert/strict'
import { rozpocznij } from '../lokalnie/powrot.mjs'
import { sprawdz } from '../lokalnie/google.mjs'

test('odrzuć błędny state, następnie wymień kod i odnów dostęp',async () => {
  const p = await rozpocznij('test',5000)
  assert.equal((await fetch(p.adres+'?state=x')).status,400)
  const stan = p.url.searchParams.get('state')
  assert.equal(p.url.searchParams.get('code_challenge_method'),'S256')
  await fetch(p.adres+'?code=test&state='+stan)
  let liczba = 0
  const wynik = await sprawdz(p,{},async (_, {body}) => {
    assert.equal(body.get('grant_type'),liczba++ ? 'refresh_token':'authorization_code')
    return Response.json({access_token:'test',refresh_token:'test'})
  })
  assert.equal(liczba,2)
  assert.equal(wynik,'Wymiana i odnowienie OK')
})
test('odmowa i przekroczenie czasu',async()=>{
  const p=await rozpocznij('test')
  const odmowa=assert.rejects(p.kod,/Brak kodu/)
  await fetch(p.adres+'?error=access_denied&state='+p.url.searchParams.get('state'))
  await odmowa
  await assert.rejects((await rozpocznij('test',30)).kod,/Limit czasu/)
})
test('brak odnowienia i błąd HTTP',async()=>{
  const p={kod:'test'}
  assert.equal(await sprawdz(p,{},async()=>Response.json({access_token:'x'})),
    'Wymiana OK, brak tokenu odświeżającego')
  assert.equal(await sprawdz(p,{},async()=>new Response(null,{status:400})),'Brak tokenu dostępu')
})
