// Theme toggle
const toggleBtn = document.getElementById("theme-toggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  toggleBtn.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
});

// Contact form alert
document.querySelector("form").addEventListener("submit", e => {
  e.preventDefault();
  alert("Message sent! I’ll get back to you soon.");
});
