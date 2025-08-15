let isDarkMode = false;
const themeButton = document.getElementById("toggleThemeBtn");

themeButton.addEventListener("click", () => {
  document.body.style.backgroundColor = isDarkMode ? "white" : "#121212";
  document.body.style.color = isDarkMode ? "black" : "#f1f1f1";
  themeButton.textContent = isDarkMode ? "Switch to Dark Mode" : "Switch to Light Mode";
  isDarkMode = !isDarkMode;
});