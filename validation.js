//Validation ensures user input is correct before processing (e.g., forms, login, signup).
//There are two main types:
//Client-side validation (Browser)
//Server-side validation (Backend — always required for security)

//1️⃣ Basic Client-Side Validation
//Using Simple JavaScript Conditions
{/* <form onsubmit="return validateForm()">
  <input type="text" id="username" placeholder="Username">
  <input type="password" id="password" placeholder="Password">
  <button type="submit">Submit</button>
</form> */}

{/* <script>
function validateForm() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value; */}
let username = "john";
  if (username === "") {
    alert("Username is required");
    return false;
  }

  if (password.length < 6) {
    alert("Password must be at least 6 characters");
    return false;
  }

  return true;

// </script>

// 2️⃣ Validation Using Regular Expressions
// 📧 Email Validation
function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}
//Password Validation
//(Min 8 chars, 1 uppercase, 1 lowercase, 1 number)

function validatePassword(password) {
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  return regex.test(password);
}
// Phone Number (10 digits)
function validatePhone(phone) {
  const regex = /^\d{10}$/;
  return regex.test(phone);
}

// 3️⃣ HTML5 Built-in Validation (Easy Way)
// <form>
//   <input type="email" required>
//   <input type="password" minlength="8" required>
//   <input type="number" min="1" max="100">
//   <button type="submit">Submit</button>
// </form>

// Built-in Attributes:
// required
// min
// max
// minlength
// maxlength
// pattern
// type="email"

// 4️⃣ Real-Time Validation Example
const emailInput = document.getElementById("email");

emailInput.addEventListener("input", function() {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!regex.test(this.value)) {
    this.style.border = "2px solid red";
  } else {
    this.style.border = "2px solid green";
  }
});

// //5️⃣ Best Practices
// ✔ Always validate on the server
// ✔ Use clear error messages
// ✔ Validate required fields first
// ✔ Avoid overly complex regex
// ✔ Sanitize inputs to prevent XSS/SQL injection

//  Example: Complete Simple Validation
function validate() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!validateEmail(email)) {
    alert("Invalid Email");
    return false;
  }

  if (!validatePassword(password)) {
    alert("Weak Password");
    return false;
  }

  alert("Form Submitted Successfully");
  return true;
}


//  Advanced form validation project example
//  Interview questions on validation
// Validation in React
// Mini login/signup form project




