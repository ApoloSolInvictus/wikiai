const form = document.querySelector('form');
const input = document.querySelector('#consulta');
const status = document.querySelector('#estado');
const results = document.querySelector('#resultados');
const ignored = new Set('a al de del el en es la las los por que un una y cual'.split(' '));
let index;

function words(text) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').match(/[\p{L}\p{N}]+/gu) ?? [];
}

function search(documents, query) {
  const terms = [...new Set(words(query).filter(word => !ignored.has(word)))];
  return documents.map(document => {
    const title = new Set(words(document.title));
    const body = new Set(words(document.text));
    const score = terms.reduce((total, term) => total + (title.has(term) ? 3 : 0) + (body.has(term) ? 1 : 0), 0);
    return { document, score };
  }).filter(entry => entry.score > 0).sort((a, b) => b.score - a.score).map(entry => entry.document);
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  const query = input.value.trim();
  results.replaceChildren();
  if (!query) {
    status.textContent = 'Escribe una consulta.';
    return;
  }
  form.querySelector('button').disabled = true;
  status.textContent = 'Buscando…';
  try {
    if (!index) {
      const response = await fetch('./indice.json');
      if (!response.ok) throw new Error('Index unavailable');
      index = await response.json();
    }
    const matches = search(index, query);
    for (const match of matches) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      const snippet = document.createElement('p');
      link.href = match.url;
      link.textContent = match.title;
      snippet.textContent = match.text;
      item.append(link);
      if (match.collection) {
        const metadata = document.createElement('p');
        metadata.textContent = match.collection + ' · ' + match.date + ' · Resumen';
        item.append(metadata);
      }
      item.append(snippet);
      results.append(item);
    }
    status.textContent = matches.length
      ? `${matches.length} ${matches.length === 1 ? 'resultado' : 'resultados'}`
      : 'No encontramos documentos para esa búsqueda.';
  } catch {
    status.textContent = 'El índice no está disponible. Intenta de nuevo.';
  } finally {
    form.querySelector('button').disabled = false;
  }
});
