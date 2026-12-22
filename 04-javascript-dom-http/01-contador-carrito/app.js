const UNIT_PRICE = 29.99;

const decreaseButton = document.getElementById("decrease");
const increaseButton = document.getElementById("increase");
const quantityOutput = document.getElementById("quantity");
const totalOutput = document.getElementById("total");

let quantity = 0;

function render() {
  quantityOutput.textContent = String(quantity);
  totalOutput.textContent = `${(quantity * UNIT_PRICE).toFixed(2).replace(".", ",")} €`;
  decreaseButton.disabled = quantity === 0;
}

decreaseButton.addEventListener("click", () => {
  if (quantity > 0) {
    quantity -= 1;
    render();
  }
});

increaseButton.addEventListener("click", () => {
  quantity += 1;
  render();
});

render();
