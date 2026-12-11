const button = document.getElementById("actionBtn");
const message = document.getElementById("message");

button.addEventListener("click", function () {
  message.textContent = "Awesome! Your JavaScript is working.";
  document.body.style.backgroundColor = "#d1e7dd";
});
