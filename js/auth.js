// auth.js
import { auth } from "./firebase.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

// Get elements
const loginBtn = document.getElementById("loginBtn");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

loginBtn.addEventListener("click", async () => {
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  // Basic validation
  if (!email || !password) {
    alert("Please enter email and password");
    return;
  }

  try {
    // Firebase login
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    
    // Login successful
    alert(`Welcome, ${userCredential.user.displayName || "User"}!`);
    window.location.href = "dashboard.html"; // Redirect to home/dashboard
  } catch (error) {
    // Handle login errors
    alert(error.message);
  }
});
