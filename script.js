const loginForm = document.getElementById("loginForm");
const closeCardBtn = document.getElementById("closeCardBtn");
const loginCard = document.getElementById("loginCard");
const message = document.getElementById("message");

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!email || !password) {
    setMessage("Please enter email and password.", "error");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setMessage("Please enter a valid email.", "error");
    return;
  }

  if (password.length < 6) {
    setMessage("Password must be at least 6 characters.", "error");
    return;
  }

  setMessage("Login successful (demo).", "success");
  loginForm.reset();
});

closeCardBtn.addEventListener("click", () => {
  loginCard.style.display = "none";
});

function setMessage(text, type) {
  message.textContent = text;
  message.className = `message ${type}`;
}
