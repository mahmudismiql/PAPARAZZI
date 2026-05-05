
function toggleTheme() {
  const body = document.body;
  const theme = localStorage.getItem('theme') || 'light';
  const newTheme = theme === 'light' ? 'dark' : 'light';
  
  if (newTheme === 'dark') {
    body.classList.add('dark-theme');
    document.querySelector('.theme-toggle').textContent = 'Theme';
  } else {
    body.classList.remove('dark-theme');
    document.querySelector('.theme-toggle').textContent = 'Theme';
  }
  
  localStorage.setItem('theme', newTheme);
}

window.addEventListener('DOMContentLoaded', function() {
  const theme = localStorage.getItem('theme') || 'light';
  const body = document.body;
  
  if (theme === 'dark') {
    body.classList.add('dark-theme');
    document.querySelector('.theme-toggle').textContent = 'Theme';
  }
});

document
        .getElementById("loginForm")
        .addEventListener("submit", function (event) {
          event.preventDefault();
          const username = document.getElementById("username").value;
          const password = document.getElementById("password").value;

          const user = localStorage.getItem(username);

          if (user) {
            const parsedUser = JSON.parse(user);
            if (parsedUser.password === password) {
              localStorage.setItem("user", JSON.stringify(parsedUser));
              window.location.href = "index.html";
            } else {
              alert("Incorrect password");
            }
          } else {
            alert("User not found");
          }
        });