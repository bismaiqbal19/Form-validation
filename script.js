document.getElementById("myForm").addEventListener("submit", function(event) {
  event.preventDefault(); // prevent reload

  let valid = true;

  // Name
  const name = document.getElementById("name").value.trim();
  if (name.length < 3) {
    document.getElementById("nameError").innerText = "Name must be at least 3 characters.";
    valid = false;
  } else document.getElementById("nameError").innerText = "";

  // Email
  const email = document.getElementById("email").value.trim();
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    document.getElementById("emailError").innerText = "Enter a valid email.";
    valid = false;
  } else document.getElementById("emailError").innerText = "";

  // Password
  const password = document.getElementById("password").value;
  if (password.length < 6) {
    document.getElementById("passwordError").innerText = "Password must be at least 6 characters.";
    valid = false;
  } else document.getElementById("passwordError").innerText = "";

  // Confirm Password
  const confirmPassword = document.getElementById("confirmPassword").value;
  if (password !== confirmPassword) {
    document.getElementById("confirmError").innerText = "Passwords do not match.";
    valid = false;
  } else document.getElementById("confirmError").innerText = "";

  // If valid → open success page
  if (valid) {
    window.location.href = "success.html";
  }
});

// Password strength meter
document.getElementById("password").addEventListener("input", function() {
  const strengthMeter = document.getElementById("strengthMeter");
  const strengthText = document.getElementById("strengthText");
  const val = this.value;
  let strength = 0;

  if (val.match(/[a-z]+/)) strength++;
  if (val.match(/[A-Z]+/)) strength++;
  if (val.match(/[0-9]+/)) strength++;
  if (val.match(/[$@#&!]+/)) strength++;

  strengthMeter.style.width = (strength * 25) + "%";

  if (strength < 2) {
    strengthMeter.style.background = "red";
    strengthText.innerText = "Weak";
    strengthText.style.color = "red";
  } else if (strength < 3) {
    strengthMeter.style.background = "orange";
    strengthText.innerText = "Medium";
    strengthText.style.color = "orange";
  } else {
    strengthMeter.style.background = "green";
    strengthText.innerText = "Strong";
    strengthText.style.color = "green";
  }
});

// Bio character counter
document.getElementById("bio").addEventListener("input", function() {
  const count = this.value.length;
  document.getElementById("bioCount").innerText = count + "/150";
});

