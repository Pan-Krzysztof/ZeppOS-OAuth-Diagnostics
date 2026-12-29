// Kontrakt raportu z setting/raport.js oraz setting/parametry.js w v0.1.0.
const podstawa = {
  schema:[1], version:['0.1.0'], target:['trex3pro-48mm'],
  request:['valid','invalid','not_tested'], callback_test:['1','2','3','4','unknown'],
  callback:['returned','token_present','denied','error','callback_only','manual_cancel','not_observed'],
  refresh:['not_tested']
}
const pola = {
  redirect_uri:['zepp','other'], client_id:['present'], response_type:['code','token'],
  access_type:['online','offline'], prompt:['consent','select_account','none','login'],
  code_challenge:['present'], code_challenge_method:['plain','S256'],
  state:['present'], nonce:['present']
}
const pelny = {...podstawa}
for (const [k,v] of Object.entries(pola)) pelny[k] = [...v,'empty','other','missing']
const reczny = {
  manual:[1], http:[400,401], reason:['missing_client_id','invalid_client','unknown'],
  trial:['1','2','3','4','unknown']
}

function wymagaj(warunek) {
  if (!warunek) throw new Error('REJECTED')
}

// Płaski JSON. Każdy klucz liczymy przed utratą duplikatów przez JSON.parse.
export function sprawdz(tekst) {
  wymagaj(typeof tekst === 'string' && tekst.length <= 4096)
  let dane
  try { dane = JSON.parse(tekst) } catch { throw new Error('REJECTED') }
  wymagaj(dane && typeof dane === 'object' && !Array.isArray(dane))
  const klucze = Object.keys(dane)
  const bezNapisow = tekst.replace(/"(?:[^"\\]|\\.)*"/g,'')
  // Numery schematów i statusy HTTP przyjmujemy jako pełne liczby całkowite.
  wymagaj(!/[.eE]/.test(bezNapisow))
  wymagaj(bezNapisow.split(':').length === klucze.length+1)
  const wzor = Object.hasOwn(dane,'manual') ? reczny : dane.request === 'valid' ? pelny : podstawa
  wymagaj(klucze.length === Object.keys(wzor).length)
  for (const [klucz,wartosci] of Object.entries(wzor)) {
    wymagaj(Object.hasOwn(dane,klucz) && wartosci.includes(dane[klucz]))
  }
  return Object.fromEntries(Object.keys(wzor).map(k=>[k,dane[k]]))
}
