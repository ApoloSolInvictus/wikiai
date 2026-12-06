const chatForm = document.querySelector('#chat');
const questionInput = document.querySelector('#pregunta');
const reply = document.querySelector('#respuesta');
const citations = document.querySelector('#fuentes');
const askButton = chatForm.querySelector('button');

chatForm.addEventListener('submit', async event => {
  event.preventDefault();
  const question = questionInput.value.trim();
  citations.replaceChildren();
  if (!question) {
    reply.textContent = 'Escribe una pregunta.';
    return;
  }
  askButton.disabled = true;
  reply.textContent = 'Consultando los documentos…';
  try {
    const response = await fetch('./api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question })
    });
    const data = await response.json();
    if (!response.ok) {
      reply.textContent = data.error || 'El chat no está disponible en este momento.';
      return;
    }
    reply.textContent = data.answer;
    for (const source of data.sources) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = source.url;
      link.textContent = source.title;
      item.append(link);
      citations.append(item);
    }
  } catch {
    reply.textContent = 'El chat no está disponible en este momento.';
  } finally {
    askButton.disabled = false;
  }
});
