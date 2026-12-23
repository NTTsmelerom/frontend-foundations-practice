let comments = [
  { id: 'a', author: 'Ana', text: 'Buen recurso', favorite: false },
  { id: 'b', author: 'Luis', text: 'Revisar despues', favorite: false },
];
const list = document.querySelector('[data-comments]');

function render() {
  list.textContent = '';

  for (const comment of comments) {
    const item = document.createElement('li');
    const text = document.createTextNode(comment.author + ': ' + comment.text);
    item.appendChild(text);

    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.id = comment.id;
    if (comment.favorite) {
      button.textContent = 'Quitar favorito';
    } else {
      button.textContent = 'Marcar favorito';
    }
    item.appendChild(button);

    list.appendChild(item);
  }
}

list.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-id]');
  if (!button) {
    return;
  }

  const updatedComments = [];
  for (const comment of comments) {
    if (comment.id === button.dataset.id) {
      updatedComments.push({
        id: comment.id,
        author: comment.author,
        text: comment.text,
        favorite: !comment.favorite,
      });
    } else {
      updatedComments.push(comment);
    }
  }
  comments = updatedComments;

  render();
});
render();
