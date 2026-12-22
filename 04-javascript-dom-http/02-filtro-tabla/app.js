const searchInput = document.getElementById("search");
const clearButton = document.getElementById("clear");
const emptyMessage = document.getElementById("empty");
const rows = document.querySelectorAll("#rows tr");

const counter = document.createElement("p");
counter.id = "result-count";
emptyMessage.parentNode.insertBefore(counter, emptyMessage);

function applyFilter(value) {
    const term = value.trim().toLowerCase();
    let visibleCount = 0;

    for (const row of rows) {
        const text = row.textContent.toLowerCase();
        let matches = false;

        if (term === "") {
            matches = true;
        } else if (text.includes(term)) {
            matches = true;
        }

        if (matches) {
            row.hidden = false;
            visibleCount = visibleCount + 1;
        } else {
            row.hidden = true;
        }
    }

    if (visibleCount === 0) {
        emptyMessage.hidden = false;
    } else {
        emptyMessage.hidden = true;
    }

    counter.textContent = "Resultados: " + visibleCount;
}

searchInput.addEventListener("input", () => {
    applyFilter(searchInput.value);
});

clearButton.addEventListener("click", () => {
    searchInput.value = "";
    applyFilter("");
});

applyFilter("");
