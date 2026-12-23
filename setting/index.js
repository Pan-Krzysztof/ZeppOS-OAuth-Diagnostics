// Próby diagnostyczne w ustawieniach telefonu.
import { opcje, odczytaj } from './parametry.js'
import { zwrot } from './zwrot.js'

AppSettingsPage({
  build({settingsStorage: m}) {
    const tekst = tekst => Text({paragraph:true},tekst)
    const zapisz = wynik => m.setItem('status',wynik)
    const proba = n => Auth({...opcje(n), title:'Auth '+n,label:'Próba '+n,
      ...(n === 4 ? {requestTokenUrl:'https://oauth2.googleapis.com/token'} : {}),
      ...zwrot(n === 4,zapisz)})
    return View({},[
      tekst('Nie loguj się. Próba 4 bada onAccessToken.'),
      proba(3),proba(1),proba(2),proba(4),
      TextInput({label:'Adres próby 3',onChange:adres => m.setItem('wynik',JSON.stringify(odczytaj(adres)))}),
      tekst(m.getItem('wynik') || ''),
      tekst(m.getItem('status') || ''),
      Button({label:'Oznacz anulowanie',onClick:()=>zapisz('manual_cancel')}),
      Button({label:'Wyczyść',onClick:()=>{m.removeItem('wynik');m.removeItem('status')}})
    ])
  }
})
