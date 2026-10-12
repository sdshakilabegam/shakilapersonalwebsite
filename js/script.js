// =========================================================
// Shakila Begam S.D. — Simple Website Script
// Handles: footer year, contact form validation
// =========================================================

document.addEventListener("DOMContentLoaded", function () {

  // Set the current year in the footer
  document.getElementById("year").textContent = new Date().getFullYear();

  // Contact form validation
  var form = document.getElementById("contactForm");
  var formMsg = document.getElementById("formMsg");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var message = document.getElementById("message").value.trim();
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name === "" || email === "" || message === "") {
      formMsg.style.color = "red";
      formMsg.textContent = "Please fill in all fields.";
      return;
    }

    if (!emailPattern.test(email)) {
      formMsg.style.color = "red";
      formMsg.textContent = "Please enter a valid email address.";
      return;
    }

    formMsg.style.color = "green";
    formMsg.textContent = "Thanks, " + name + "! Your message has been noted.";
    form.reset();
  });

});
