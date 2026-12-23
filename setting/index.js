// Formularz przyjmuje wyłącznie parametry publiczne.
import { odczytaj } from './parametry.js'
import { domyslne, zgodne, poprawne, ustawienia, opcje } from './konfiguracja.js'
import { zwrot } from './zwrot.js'

import { raport, opis } from './raport.js'

AppSettingsPage({
  build({settingsStorage:m}) {
    const ang = m.getItem('lang') === 'en'
    const t = (pl,en) => ang ? en : pl
    const naglowek = nazwa => Text({bold:true,paragraph:true,style:{fontSize:'18px',marginTop:'18px'}},nazwa)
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
    if (!zgodne(dane)) bledy.push('authorizeUrl + requestTokenUrl')
    const proba = n => Auth({...opcje(n,dane), title:'Auth '+n,label:t('Próba ','Test ')+n,
      ...zwrot(n === 4,w=>{m.setItem('status',w);m.setItem('proba',String(n))})})
    const wynik = raport(m)
    return View({style:{padding:'16px'}},[
      naglowek('OAuth Diagnostics · '+wynik.version),
      tekst('T-Rex 3 Pro · 48 mm / API 3.0'),
      przycisk(ang ? 'Polski' : 'English',()=>m.setItem('lang',ang?'pl':'en')),
      tekst(t('Nie loguj się do Google. Używaj tylko kontrolowanego dostawcy testowego.','Do not sign in to Google. Use only a controlled test provider.')),
      naglowek(t('Analiza adresu','Request inspection')),
      ...(bledy.length ? [tekst(t('Popraw ','Correct ')+bledy.join(', '))] : [
        tekst(t('Otwórz próbę 3. Strona celowo nie działa. Wklej tylko początkowy adres z przeglądarki.','Start test 3. The page fails by design. Paste only the initial browser URL.')),
        proba(3),
        TextInput({label:t('Sprawdź adres lokalnie','Inspect URL locally'),onChange:adres =>
          m.setItem('wynik',JSON.stringify(odczytaj(adres,dane.authorizeUrl)))}),
        naglowek(t('Porównaj żądania','Compare requests')),
        tekst(t('1 bez dodatków, 2 z dodatkami. Obie próby tylko odnotowują powrót.','1 basic, 2 with extra parameters. Both only record a return.')),
        proba(1),proba(2),
        tekst(t('4 pozwala Zepp wysłać kod do skonfigurowanego adresu wymiany. Sprawdź oba adresy przed próbą.','4 allows Zepp to send a code to the configured token endpoint. Check both URLs first.')),
        tekst(dane.authorizeUrl),tekst(dane.requestTokenUrl),
        proba(4)
      ]),
      przycisk(t('Oznacz anulowanie','Mark cancelled'),()=>{m.removeItem('proba');m.setItem('status','manual_cancel')}),
      naglowek(t('Wyniki','Results')),
      tekst(t('Adres i ostatni powrót to osobne obserwacje. Odnowienie bada skrypt Desktop.','URL and last callback are independent. Refresh is tested on Desktop.')),
      ...opis(wynik).split('\n').map(tekst),
      TextInput({label:'JSON',multiline:true,rows:6,value:JSON.stringify(wynik),onChange:()=>{}}),
      przycisk(t('Wyczyść wyniki','Clear results'),wyczysc),
      naglowek(t('Konfiguracja','Configuration')),
      tekst(t('Tylko dane publiczne. Bez sekretów. Adresy HTTPS bez parametrów. Zakresy oddziel spacjami.','Public values only. No secrets. HTTPS URLs without queries. Separate scopes with spaces.')),
      tekst('prompt · consent / select_account / login / none'),
      tekst('access_type · offline / online'),
      ...klucze.map(pole),
      przycisk(t('Przywróć ustawienia','Restore defaults'),()=>{
        wyczysc()
        for (const k of klucze) {m.removeItem('cfg_'+k);m.removeItem('blad_'+k)}
      }),
      naglowek(t('Pomoc','Help')),
      tekst(t('Domyślny klient jest fikcyjny. Błąd 401 jest oczekiwany. Przed kolejną próbą wyczyść wyniki.','The default client is invalid. Expect HTTP 401. Clear results before each new test.'))
    ])
  }
})
