const container = document.querySelector(".container");
const registerBtn = document.querySelector(".btn-register-btn");
const loginBtn = document.querySelector(".btn-login-btn");

registerBtn.addEventListener("click", () => {
  container.classList.add("active");
});
loginBtn.addEventListener("click", () => {
  container.classList.remove("active");
});
