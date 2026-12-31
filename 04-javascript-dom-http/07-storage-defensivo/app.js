const KEY = 'frontend-foundations-density';
const ALLOWED_VALUES = ['comfortable', 'compact'];

export function readDensity(storage = localStorage) {
  const raw = storage.getItem(KEY);
  if (raw === null) {
    return 'comfortable';
  }

  let value;
  try {
    value = JSON.parse(raw);
  } catch (error) {
    return 'comfortable';
  }

  if (ALLOWED_VALUES.includes(value)) {
    return value;
  } else {
    return 'comfortable';
  }
}

const select = document.querySelector('[data-density]');
const output = document.querySelector('[data-output]');
function render() {
  const density = readDensity();
  select.value = density;
  output.textContent = `Densidad actual: ${density}`;
}
select.addEventListener('change', () => {
  localStorage.setItem(KEY, JSON.stringify(select.value));
  render();
});
render();
