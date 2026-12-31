import { readUrlState, toSearchParams } from './url-state.js';

const form = document.querySelector('form');
const queryInput = form.querySelector('[name="query"]');
const categorySelect = form.querySelector('[name="category"]');
const sortSelect = form.querySelector('[name="sort"]');
const output = document.querySelector('[data-output]');

function render() {
  const state = readUrlState(window.location.search);
  queryInput.value = state.query;
  categorySelect.value = state.category;
  sortSelect.value = state.sort;
  output.textContent = JSON.stringify(state);
}

form.addEventListener('change', () => {
  const nextState = {
    query: queryInput.value.trim(),
    category: categorySelect.value,
    sort: sortSelect.value,
    page: 1,
  };

  const params = toSearchParams(nextState);
  let newUrl = window.location.pathname;
  if (params.toString() !== '') {
    newUrl = newUrl + '?' + params.toString();
  }

  window.history.pushState(null, '', newUrl);
  render();
});

window.addEventListener('popstate', render);
render();
