const modeButtons = [...document.querySelectorAll('.modes button')];
for (const button of modeButtons) {
  button.addEventListener('click', () => {
    for (const candidate of modeButtons) {
      const active = candidate === button;
      candidate.setAttribute('aria-pressed', active);
      document.getElementById(candidate.getAttribute('aria-controls')).hidden = !active;
    }
  });
}

const searchForm = document.querySelector('#buscador');
const searchInput = searchForm.querySelector('input');
for (const suggestion of document.querySelectorAll('[data-query]')) {
  suggestion.addEventListener('click', () => {
    searchInput.value = suggestion.dataset.query;
    searchForm.requestSubmit();
  });
}
