// Do magazynu trafia wyłącznie kategoria zdarzenia.
export function zwrot(wymiana, zapisz) {
  function ocen(dane) {
    if (dane && dane.error === 'access_denied') return 'denied'
    if (dane && dane.error) return 'error'
    if (!wymiana) return 'returned'
    if (dane && (dane.access_token || dane.accessToken)) return 'token_present'
    return 'callback_only'
  }
  const odbierz = dane => zapisz(ocen(dane))
  return wymiana ? {onAccessToken:odbierz} : {onReturn:odbierz}
}
