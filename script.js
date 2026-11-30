const menuBtn = document.querySelector("#menu-btn");
const navMenu = document.querySelector("#nav-menu");

menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("hidden");
});

const form = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");

function showError(input, message) {
  const errorElement =
    document.querySelector(`#${input.id}-error`);
  errorElement.textContent = message;
}

function clearError(input) {
  const errorElement =
    document.querySelector(`#${input.id}-error`);
  errorElement.textContent = "";
}

form.addEventListener("submit", (event) => {
  let isValid = true;

  if (nameInput.value.trim() === "") {
    showError(nameInput, "Name is required.");
    isValid = false;
  }

  if (emailInput.value.trim() === "") {
    showError(emailInput, "Email is required.");
    isValid = false;
  }

  if (!isValid) {
    event.preventDefault();
  }
});

nameInput.addEventListener("input", () => {
  if (nameInput.value.trim() !== "") {
    clearError(nameInput);
  }
});

emailInput.addEventListener("input", () => {
  if (emailInput.value.trim() !== "") {
    clearError(emailInput);
  }
});

const factBtn = document.querySelector("#fact-btn");
const factDisplay = document.querySelector("#fact-display");

factBtn.addEventListener("click", async () => {
  factDisplay.textContent = "Loading...";

  try {
    const response = await fetch(
      "https://uselessfacts.jsph.pl/api/v2/facts/random"
    );

    if (!response.ok) {
      throw new Error("Failed to load fact.");
    }

    const data = await response.json();

    factDisplay.textContent = data.text;
  } catch (error) {
    factDisplay.textContent =
      "Sorry, something went wrong. Please try again.";
    console.error(error);
  }
});