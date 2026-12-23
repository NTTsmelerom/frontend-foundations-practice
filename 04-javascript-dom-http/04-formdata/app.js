export function collectionFromFormData(formData) {
  const title = formData.get('title').trim();
  const category = formData.get('category');
  const favorite = formData.get('favorite') === 'on';
  return { title: title, category: category, favorite: favorite };
}

if (typeof document !== 'undefined') {
  const form = document.querySelector('form');
  const output = document.querySelector('[data-output]');
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const isValid = form.reportValidity();
    if (!isValid) {
      return;
    }

    const collection = collectionFromFormData(new FormData(form));
    output.textContent = 'Colección guardada: ' + collection.title;
  });
}
