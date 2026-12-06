for (const chatForm of document.querySelectorAll('[data-chat]')) {
  const questionInput = chatForm.elements.question;
  const reply = chatForm.parentElement.querySelector('[role="status"]');
  const citations = chatForm.parentElement.querySelector('.sources');
  const askButton = chatForm.querySelector('button');
  const mode = chatForm.dataset.mode;

  chatForm.addEventListener('submit', async event => {
    event.preventDefault();
    const question = questionInput.value.trim();
    citations.replaceChildren();
    if (!question) {
      reply.textContent = 'Escribe una pregunta.';
      return;
    }
    askButton.disabled = true;
    reply.textContent = mode === 'wikileaks' ? 'Buscando en WikiLeaks…' : 'Consultando los documentos…';
    try {
      const response = await fetch('./api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, mode })
      });
      const data = await response.json();
      if (!response.ok) {
        reply.textContent = data.error || 'La consulta no está disponible en este momento.';
        return;
      }
      const urls = new Set(data.sources.map(source => source.url));
      const answer = mode === 'wikileaks'
        ? data.answer.replace(/\s*\(\[[^\]\n]+\]\((https:\/\/[^\s)]+)\)\)/g, (citation, url) => urls.has(url) ? '' : citation)
        : data.answer;
      reply.textContent = data.noSources ? 'La búsqueda no encontró fuentes de WikiLeaks para esta consulta.' : answer;
      for (const source of data.sources) {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = source.url;
        link.textContent = source.title;
        item.append(link);
        citations.append(item);
      }
    } catch {
      reply.textContent = 'La consulta no está disponible en este momento.';
    } finally {
      askButton.disabled = false;
    }
  });
}
