// NOVA UI interactions: form validation, dismissible alerts, theme switch.
const form = document.querySelector("#demoForm");
const nameInput = document.querySelector("#nameInput");
const emailInput = document.querySelector("#emailInput");
const nameError = document.querySelector("#nameError");
const emailError = document.querySelector("#emailError");
const formResult = document.querySelector("#formResult");

function setFieldState(input, errorElement, isInvalid) {
  input.setAttribute("aria-invalid", String(isInvalid));
  errorElement.classList.toggle("visible", isInvalid);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const nameInvalid = nameInput.value.trim().length < 3;
  const emailInvalid = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim());
  setFieldState(nameInput, nameError, nameInvalid);
  setFieldState(emailInput, emailError, emailInvalid);
  if (nameInvalid || emailInvalid) {
    formResult.textContent = "Iltimos, xatolarni tekshirib qayta urinib ko‘ring.";
    formResult.style.color = "var(--color-danger)";
    (nameInvalid ? nameInput : emailInput).focus();
    return;
  }
  formResult.textContent = "Muvaffaqiyatli! Forma tekshiruvdan o‘tdi.";
  formResult.style.color = "var(--color-success)";
});

[[nameInput, nameError], [emailInput, emailError]].forEach(([input, error]) => {
  input.addEventListener("input", () => {
    if (input === nameInput) setFieldState(input, error, input.value.trim().length > 0 && input.value.trim().length < 3);
    else setFieldState(input, error, input.value.trim().length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim()));
    formResult.textContent = "";
  });
});

document.querySelectorAll(".alert-close").forEach((button) => {
  button.addEventListener("click", () => {
    const alert = button.closest(".alert");
    alert.style.transition = "opacity .2s, transform .2s";
    alert.style.opacity = "0";
    alert.style.transform = "translateX(12px)";
    window.setTimeout(() => alert.remove(), 220);
  });
});

const themeToggle = document.querySelector("#themeToggle");
const themeSwitch = document.querySelector("#themeSwitch");
function applyTheme(isLight) {
  document.body.classList.toggle("light-theme", isLight);
  themeToggle.textContent = isLight ? "☾" : "☼";
  themeSwitch.checked = !isLight;
}
themeToggle.addEventListener("click", () => applyTheme(!document.body.classList.contains("light-theme")));
themeSwitch.addEventListener("change", () => applyTheme(!themeSwitch.checked));
