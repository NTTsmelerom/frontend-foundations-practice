const form = document.getElementById("form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const termsInput = document.getElementById("terms");
const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const passwordError = document.getElementById("password-error");
const termsError = document.getElementById("terms-error");
const status = document.getElementById("status");

function showError(input, errorElement, message) {
  if (message === "") {
    errorElement.textContent = "";
    input.removeAttribute("aria-describedby");
  } else {
    errorElement.textContent = message;
    input.setAttribute("aria-describedby", errorElement.id);
  }
}

function validateName() {
  const value = nameInput.value.trim();

  if (value.length < 2) {
    showError(nameInput, nameError, "El nombre debe tener al menos 2 caracteres.");
    return false;
  } else {
    showError(nameInput, nameError, "");
    return true;
  }
}

function validateEmail() {
  if (!emailInput.checkValidity()) {
    showError(emailInput, emailError, "Introduce un email válido.");
    return false;
  } else {
    showError(emailInput, emailError, "");
    return true;
  }
}

function validatePassword() {
  const value = passwordInput.value;
  const hasNumber = /[0-9]/.test(value);

  if (value.length < 8 || !hasNumber) {
    showError(passwordInput, passwordError, "La contraseña debe tener al menos 8 caracteres y un número.");
    return false;
  } else {
    showError(passwordInput, passwordError, "");
    return true;
  }
}

function validateTerms() {
  if (!termsInput.checked) {
    showError(termsInput, termsError, "Debes aceptar las condiciones.");
    return false;
  } else {
    showError(termsInput, termsError, "");
    return true;
  }
}

nameInput.addEventListener("blur", () => {
  validateName();
});

emailInput.addEventListener("blur", () => {
  validateEmail();
});

passwordInput.addEventListener("blur", () => {
  validatePassword();
});

termsInput.addEventListener("blur", () => {
  validateTerms();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const nameValid = validateName();
  const emailValid = validateEmail();
  const passwordValid = validatePassword();
  const termsValid = validateTerms();

  if (!nameValid) {
    nameInput.focus();
    return;
  }
  if (!emailValid) {
    emailInput.focus();
    return;
  }
  if (!passwordValid) {
    passwordInput.focus();
    return;
  }
  if (!termsValid) {
    termsInput.focus();
    return;
  }

  status.textContent = "Cuenta creada correctamente.";
});
