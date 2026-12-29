// Lokalny filtr. Żadnego częściowego wyniku ani surowych komunikatów wyjątków.
import { openSync, readSync, closeSync, fstatSync } from 'node:fs'
import { sprawdz } from './walidacja.mjs'
import { diagnoza, porownaj } from './diagnostyka.mjs'

function wczytaj(plik) {
  // Odrzuć ścieżki sieciowe przed otwarciem pliku.
  if (/^[\\/]{2}|^[a-z][a-z0-9+.-]*:\/\//i.test(plik)) throw new Error()
  const uchwyt = openSync(plik,'r')
  try {
    const opis = fstatSync(uchwyt)
    if (!opis.isFile() || opis.size > 4096) throw new Error()
    const bufor = Buffer.alloc(opis.size)
    if (readSync(uchwyt,bufor) !== opis.size) throw new Error()
    return sprawdz(bufor.toString('utf8'))
  } finally { closeSync(uchwyt) }
}

try {
  const [tryb,...pliki] = process.argv.slice(2)
  if (!['manual','synthetic','report','historical'].includes(tryb) ||
      !pliki.length || pliki.length > 20) throw new Error()
  const lista = pliki.map(wczytaj)
  if (lista.some(d=>tryb === 'manual' && !d.manual || tryb === 'report' && d.manual))
    throw new Error()
  const wynik = {source:tryb,results:lista.map(diagnoza),changes:porownaj(lista),
    limits:['Input labels only. No verification of state, nonce, authentication or Zepp S256 support.',
      'Request and callback are independent. Refresh and device behavior were not tested by this tool.']}
  console.log(JSON.stringify(wynik,null,2))
} catch {
  console.error('REJECTED')
  process.exitCode = 1
}
