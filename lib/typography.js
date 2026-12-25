/** Keeps French double punctuation (? ! : ; ») on the same line as the word before it. */
export function frenchSpacing(text) {
  if (typeof text !== 'string') return text
  return text.replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0')
}
