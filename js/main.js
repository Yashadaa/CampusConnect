
// TrackLock Demo Login

const loginForm = document.getElementById("login-form");

if (loginForm) {
  loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("student-email").value;
    const password = document.getElementById("student-password").value;

    if (email.trim() !== "" && password.trim() !== "") {
      alert("Login successful! Welcome to TrackLock.");

      window.location.href = "dashboard.html";
    }

  });
}
document.addEventListener("DOMContentLoaded", function () {
    const menuButton = document.getElementById("menu-toggle");
    const dashboardLayout = document.querySelector(".dashboard-layout");

    if (!menuButton || !dashboardLayout) return;

    menuButton.addEventListener("click", function () {
        dashboardLayout.classList.toggle("sidebar-collapsed");

        const isOpen = !dashboardLayout.classList.contains("sidebar-collapsed");

        menuButton.setAttribute("aria-expanded", isOpen);
    });
});