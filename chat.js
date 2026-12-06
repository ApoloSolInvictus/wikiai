function setupNarration(panel) {
  const button = panel.querySelector('button');
  const player = panel.querySelector('audio');
  const status = panel.querySelector('.audio-status');
  let summary;
  let request;
  let audioUrl;

  button.addEventListener('click', async () => {
    if (!summary || request) return;
    const controller = new AbortController();
    request = controller;
    button.disabled = true;
    status.textContent = wikiText('generatingAudio');
    try {
      const response = await fetch('./api/audio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(summary),
        signal: controller.signal
      });
      if (!response.ok) throw new Error('Audio unavailable');
      const audio = await response.blob();
      if (request !== controller) return;
      audioUrl = URL.createObjectURL(audio);
      player.src = audioUrl;
      player.hidden = false;
      button.hidden = true;
      status.textContent = '';
      player.play().catch(() => {});
    } catch {
      if (request === controller) status.textContent = wikiText('audioError');
    } finally {
      if (request === controller) {
        request = undefined;
        button.disabled = false;
      }
    }
  });

  return {
    show(text, ticket) {
      summary = { text, ticket };
      panel.hidden = false;
    },
    reset() {
      request?.abort();
      request = undefined;
      summary = undefined;
      panel.hidden = true;
      status.textContent = '';
      button.hidden = false;
      button.disabled = false;
      player.pause();
      player.removeAttribute('src');
      player.hidden = true;
      if (audioUrl) {
        player.load();
        URL.revokeObjectURL(audioUrl);
        audioUrl = undefined;
      }
    }
  };
}

for (const chatForm of document.querySelectorAll('[data-chat]')) {
  const questionInput = chatForm.elements.question;
  const reply = chatForm.parentElement.querySelector('[role="status"]');
  const citations = chatForm.parentElement.querySelector('.sources');
  const askButton = chatForm.querySelector('button');
  const narration = setupNarration(chatForm.parentElement.querySelector('.narration'));

  chatForm.addEventListener('submit', async event => {
    event.preventDefault();
    const question = questionInput.value.trim();
    citations.replaceChildren();
    narration.reset();
    const relatedHeading = chatForm.parentElement.querySelector('.related-heading');
    if (relatedHeading) relatedHeading.hidden = true;
    if (!question) {
      reply.textContent = wikiText('emptyQuestion');
      return;
    }
    askButton.disabled = true;
    reply.textContent = wikiText('pendingWeb');
    try {
      const response = await fetch('./api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question })
      });
      const data = await response.json();
      if (!response.ok) {
        reply.textContent = wikiText('unavailable');
        return;
      }
      reply.textContent = data.noSources ? wikiText('noSources') : (data.answer || wikiText('noExact'));
      if (data.audioTicket && data.answer) narration.show(data.answer, data.audioTicket);
      if (relatedHeading) relatedHeading.hidden = !data.related;
      for (const source of data.sources) {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = source.url;
        link.textContent = source.title;
        item.append(link);
        citations.append(item);
      }
    } catch {
      reply.textContent = wikiText('unavailable');
    } finally {
      askButton.disabled = false;
    }
  });
}
