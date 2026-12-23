// Formularz przyjmuje wyłącznie parametry publiczne.
import { odczytaj } from './parametry.js'
import { domyslne, poprawne, ustawienia, opcje } from './konfiguracja.js'
import { zwrot } from './zwrot.js'

import { raport, opis } from './raport.js'

AppSettingsPage({
  build({settingsStorage:m}) {
    const dane = ustawienia(m)
    const klucze = Object.keys(domyslne)
    const tekst = t => Text({paragraph:true,style:{wordBreak:'break-word',lineHeight:'22px'}},t)
    const przycisk = (label,onClick) => Button({label,onClick})
    const wyczysc = () => {
      for (const k of ['wynik','status','analizaV2','proba']) m.removeItem(k)
    }
    const pole = k => TextInput({label:k,value:dane[k],onChange:w=>{
      wyczysc()
      if (poprawne(k,w)) {
        m.setItem('cfg_'+k,w)
        m.removeItem('blad_'+k)
      } else m.setItem('blad_'+k,'1')
    }})
    const bledy = klucze.filter(k=>m.getItem('blad_'+k) || !poprawne(k,dane[k]))
    const proba = n => Auth({...opcje(n,dane), title:'Auth '+n,label:'Próba '+n,
      ...zwrot(n === 4,w=>{m.setItem('status',w);m.setItem('proba',String(n))})})
    const wynik = raport(m)
    return View({style:{padding:'16px'}},[
      tekst('Wyłącznie testy. Nie loguj się do Google.'),
      ...(bledy.length ? [tekst('Popraw '+bledy.join(', '))] : [
        proba(3),proba(1),proba(2),proba(4),
        TextInput({label:'Adres początkowy',onChange:adres =>
          m.setItem('wynik',JSON.stringify(odczytaj(adres,dane.authorizeUrl)))})
      ]),
      przycisk('Oznacz anulowanie',()=>{m.removeItem('proba');m.setItem('status','manual_cancel')}),
      ...opis(wynik).split('\n').map(tekst),
      TextInput({label:'JSON',multiline:true,rows:6,value:JSON.stringify(wynik),onChange:()=>{}}),
      przycisk('Wyczyść',wyczysc),
      tekst('Konfiguracja publiczna. Bez sekretów.'),
      ...klucze.map(pole),
      przycisk('Przywróć ustawienia',()=>{
        wyczysc()
        for (const k of klucze) {m.removeItem('cfg_'+k);m.removeItem('blad_'+k)}
      })
    ])
  }
})
