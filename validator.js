const form = document.querySelector("form");
const inputFields = document.querySelectorAll("input");

function toggleState(field, isError, message) {
  const inputEl = document.querySelector(`#${field}`);
  const errorEl = document.querySelector(`#${field}-error`);
  const errorIcon = document.querySelector(`#${field}-error-icon`);
  const validIcon = document.querySelector(`#${field}-valid`);

  if (message) errorEl.textContent = message;

  console.log(!isError);

  errorEl.classList.toggle("hidden", !isError);
  errorIcon.classList.toggle("hidden", !isError);
  validIcon.classList.toggle("hidden", isError);

  inputEl.classList.toggle("border-red-600", isError);
  inputEl.classList.toggle("focus:border-red-600", isError);
  inputEl.classList.toggle("border-gray-300", !isError);
}

function validateField(input) {
  const value = input.value.trim();
  const id = input.id;

  if (id !== "confirm-password" && !value) {
    toggleState(id, true);
    return false;
  }

  if (id === "email") {
    const emailPattern = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
    if (!emailPattern.test(value)) {
      toggleState(id, true);
      return false;
    }
  }

  if (id === "confirm-password") {
    const password = document.querySelector("#password").value.trim();
    if (!value) {
      toggleState(id, true, "Password confirmation required");
      return false;
    }

    if (value !== password) {
      toggleState(id, true, "Password does not match");
      return false;
    }
  }

  toggleState(id, false);
  return true;
}

inputFields.forEach((input) => {
  input.addEventListener("input", () => validateField(input));
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  let allValid = true;
  inputFields.forEach((input) => {
    if (!validateField(input)) {
      allValid = false;
    }
  });

  console.log(allValid);

  if (allValid) {
    alert("✅ Registration successful!");
    form.reset();

    inputFields.forEach((input) => {
      const id = input.id;
      document.querySelector(`#${id}-valid`).classList.add("hidden");
    });
  }
});
