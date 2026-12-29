// Wnioski są oddzielone od kategorii zwróconych przez aplikację.
export function diagnoza(d) {
  const hipotezy = []
  const kroki = []
  if (d.manual) {
    if (d.http === 400) {
      hipotezy.push('Malformed request or missing parameter')
      kroki.push('Check the base URL locally for query parameters. Compare tests 1 and 2.')
    } else {
      hipotezy.push('Client rejected or authentication method unsupported')
      kroki.push('Check locally whether the placeholder was used and the client type matches the provider.')
    }
    if (d.reason === 'missing_client_id') kroki.push('Check client_id presence in test 3. Do not copy its value.')
    if (d.reason === 'invalid_client') kroki.push('Check the test client registration locally without logging in.')
  } else {
    if (d.request !== 'valid') kroki.push('No usable request observation. Repeat test 3 on the device.')
    else {
      if (d.client_id !== 'present') hipotezy.push('Missing or unclassified client ID')
      if (d.redirect_uri !== 'zepp') kroki.push('Compare redirect settings locally. A mismatch alone does not establish an error.')
      if (d.code_challenge_method === 'plain') kroki.push('Check whether the provider requires S256.')
      if (d.code_challenge_method === 'S256') kroki.push('S256 label only. Verify generation separately on a device.')
      if (d.code_challenge !== 'present' || !['plain','S256'].includes(d.code_challenge_method))
        hipotezy.push('Incomplete or unrecognized PKCE evidence')
      if (d.state !== 'present') kroki.push('Check state handling separately. Do not share its value.')
      if (d.response_type !== 'code') kroki.push('Check whether the provider expects the code flow.')
    }
    if (['denied','error'].includes(d.callback)) kroki.push('Check the callback category separately from the pasted request.')
    if (d.callback === 'not_observed') kroki.push('Check callback delivery on a paired device.')
    if (d.callback === 'callback_only') hipotezy.push('Unrecognized callback result')
    if (!kroki.length) kroki.push('Repeat on a paired device and compare categories only.')
  }
  return {observations:d,hypotheses:hipotezy,next_steps:kroki}
}

export function porownaj(lista) {
  const zmiany = []
  for (let i=1;i<lista.length;i++) {
    const a=lista[i-1], b=lista[i]
    const pola = new Set([...Object.keys(a),...Object.keys(b)])
    zmiany.push({from:i,to:i+1,fields:a.manual === b.manual ?
      [...pola].filter(k=>a[k] !== b[k]) : null})
  }
  return zmiany
}
