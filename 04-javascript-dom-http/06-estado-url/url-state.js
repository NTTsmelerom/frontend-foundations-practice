const categories = new Set(['all', 'learning', 'work', 'personal']);
const sorts = new Set(['recent', 'title']);

export function readUrlState(search) {
  const params = new URLSearchParams(search);

  let query = params.get('query');
  if (query === null) {
    query = '';
  } else {
    query = query.trim();
  }

  let category = params.get('category');
  if (!categories.has(category)) {
    category = 'all';
  }

  let sort = params.get('sort');
  if (!sorts.has(sort)) {
    sort = 'recent';
  }

  let page = Number(params.get('page'));
  if (!Number.isInteger(page) || page < 1) {
    page = 1;
  }

  return { query: query, category: category, sort: sort, page: page };
}

export function toSearchParams(state) {
  const params = new URLSearchParams();

  if (state.query !== '') {
    params.set('query', state.query);
  }
  if (state.category !== 'all') {
    params.set('category', state.category);
  }
  if (state.sort !== 'recent') {
    params.set('sort', state.sort);
  }
  if (state.page !== 1) {
    params.set('page', String(state.page));
  }

  return params;
}

export { categories, sorts };
