// signup.js
import { auth, db } from "./firebase.js"; // ✅ db bhi import karo
import { createUserWithEmailAndPassword, updateProfile } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

// Get elements
const signupBtn = document.getElementById("signupBtn");

signupBtn.addEventListener("click", async (e) => {
  e.preventDefault(); // ✅ prevent form default submit

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  // Basic validation
  if (!fullName || !email || !password) {
    alert("Please fill all fields");
    return;
  }

  try {
    // ✅ Create user in Firebase Authentication
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);

    // ✅ Update user profile with display name
    await updateProfile(userCredential.user, {
      displayName: fullName
    });

    // ✅ Add user document in Firestore with default role = "user"
    await setDoc(doc(db, "users", userCredential.user.uid), {
      name: fullName,
      email: email,
      role: "user",       // default role
      createdAt: new Date() // optional, user creation timestamp
    });

    alert("Account created successfully!");
    window.location.href = "index.html"; // Redirect to login page
  } catch (error) {
    console.error("Signup error:", error);
    alert(error.message);
  }
});

