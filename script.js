// 1. Select DOM elements
const toggleModeBtn = document.querySelector("#toggle-mode-btn");
const statusMessage = document.querySelector("#status-message");
const cardElement = document.querySelector("#app");
const paletteSelect = document.querySelector("#palette-select");
const fontSizeInput = document.querySelector("#font-size-input");
const readingForm = document.querySelector("#reading-form");
const readingInput = document.querySelector("#reading-input");
const readingList = document.querySelector("#reading-list");

// Track reading mode state
let isDeepFocus = false;

// 2. Button click event -> update visible reading status text
toggleModeBtn.addEventListener("click", () => {
  isDeepFocus = !isDeepFocus;
  if (isDeepFocus) {
    statusMessage.textContent = "Deep Focus active: quiet reading streak in progress.";
    toggleModeBtn.textContent = "Switch to Casual Mode";
  } else {
    statusMessage.textContent = "Ready for today's reading session—click below to switch modes.";
    toggleModeBtn.textContent = "Switch to Deep Focus";
  }
});

// 3. Live input/select events -> update palette class & note font size
paletteSelect.addEventListener("change", (event) => {
  cardElement.classList.remove("theme-purple", "theme-wine");
  const chosenPalette = event.target.value;
  if (chosenPalette === "purple" || chosenPalette === "wine") {
    cardElement.classList.add(`theme-${chosenPalette}`);
  }
});

fontSizeInput.addEventListener("input", (event) => {
  const size = Number(event.target.value);
  if (size >= 14 && size <= 32) {
    statusMessage.style.fontSize = `${size}px`;
  }
});

// 4. Form submit event -> dynamically add & manage reading entries
readingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const entryText = readingInput.value.trim();
  if (!entryText) return;

  const li = document.createElement("li");
  li.className = "reading-item";

  const entrySpan = document.createElement("span");
  entrySpan.textContent = entryText;
  entrySpan.addEventListener("click", () => {
    entrySpan.classList.toggle("completed");
  });

  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.className = "remove-btn";
  removeBtn.textContent = "Remove";
  removeBtn.addEventListener("click", () => {
    li.remove();
  });

  li.appendChild(entrySpan);
  li.appendChild(removeBtn);
  readingList.appendChild(li);

  readingInput.value = "";
  readingInput.focus();
});