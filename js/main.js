
// CampusConnect Demo Login

const loginForm = document.getElementById("login-form");

if (loginForm) {
  loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("student-email").value;
    const password = document.getElementById("student-password").value;

    if (email.trim() !== "" && password.trim() !== "") {
      alert("Login successful! Welcome to CampusConnect.");

      window.location.href = "dashboard.html";
    }

  });
}
