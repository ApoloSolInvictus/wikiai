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
    status.textContent = wikiText('emptyQuestion');
    return;
  }
  form.querySelector('button').disabled = true;
  status.textContent = wikiText('pendingChat');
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
      ? wikiText('results').replace('{n}', matches.length)
      : wikiText('noResults');
  } catch {
    status.textContent = wikiText('unavailable');
  } finally {
    form.querySelector('button').disabled = false;
  }
});
