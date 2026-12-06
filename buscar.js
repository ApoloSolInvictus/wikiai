const ignored = new Set('a al as ao com da das de del do dos did e el em en es la las los o os por que se um uma un una y cual the of to in on what when which how quando cuando'.split(' '));
const equivalents = new Map(Object.entries({
  reconheceu: 'reconocio', reconocer: 'reconocio', recognize: 'reconocio',
  recognised: 'reconocio', recognized: 'reconocio', recognition: 'reconocio',
  republic: 'republica', popular: 'popular', people: 'popular',
  court: 'constitucional', tribunal: 'constitucional',
  delayed: 'retrasa', atrasou: 'retrasa',
  treaties: 'tratados', agreements: 'tratados', acordos: 'tratados',
  trade: 'comercio'
}));

function words(text) {
  const tokens = text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').match(/[\p{L}\p{N}]+/gu) ?? [];
  return tokens.map(token => equivalents.get(token) ?? token);
}

function search(documents, query) {
  const terms = [...new Set(words(query).filter(word => !ignored.has(word)))];
  return documents.map(document => {
    const title = new Set(words(document.title));
    const body = new Set(words([document.text, document.keywords, document.id].filter(Boolean).join(' ')));
    const score = terms.reduce((total, term) => total + (title.has(term) ? 3 : 0) + (body.has(term) ? 1 : 0), 0);
    return { document, score };
  }).filter(entry => entry.score > 0).sort((a, b) => b.score - a.score).map(entry => entry.document);
}

if (typeof module !== 'undefined') module.exports = search;
