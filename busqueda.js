const form = document.querySelector('#buscador');
const input = document.querySelector('#consulta');
const status = document.querySelector('#estado');
const results = document.querySelector('#resultados');
let index;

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
      if (match.collection) {
        const metadata = document.createElement('p');
        metadata.className = 'metadata';
        metadata.textContent = [match.collection, match.id, match.date].filter(Boolean).join(' · ');
        item.append(metadata);
      }
      item.append(link, snippet);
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
