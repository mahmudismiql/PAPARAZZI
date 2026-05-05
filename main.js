// Theme toggle functionality
function toggleTheme() {
  const body = document.body;
  const theme = localStorage.getItem('theme') || 'light';
  const newTheme = theme === 'light' ? 'dark' : 'light';
  
  if (newTheme === 'dark') {
    body.classList.add('dark-theme');
    document.querySelector('.theme-toggle').textContent = 'theme';
  } else {
    body.classList.remove('dark-theme');
    document.querySelector('.theme-toggle').textContent = 'theme';
  }
  
  localStorage.setItem('theme', newTheme);
}

// Load saved theme on page load
window.addEventListener('DOMContentLoaded', function() {
  const theme = localStorage.getItem('theme') || 'light';
  const body = document.body;
  
  if (theme === 'dark') {
    body.classList.add('dark-theme');
    document.querySelector('.theme-toggle').textContent = 'theme';
  }
});

document
        .getElementById("registerForm")
        .addEventListener("submit", function (event) {
          event.preventDefault();
          const name = document.getElementById("name").value;
          const username = document.getElementById("username").value;
          const password = document.getElementById("password").value;
          const confirmPassword =
            document.getElementById("confirmPassword").value;

          if (password !== confirmPassword) {
            alert("Passwords do not match");
            return;
          }

          const user = {
            name: name,
            username: username,
            password: password,
          };

          localStorage.setItem(username, JSON.stringify(user));
          alert("Registration successful! Please login.");
          window.location.href = "../Login/login.html";
        });