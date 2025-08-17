// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-auth.js";
import { getDatabase, ref, get } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-database.js";

// Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyAGf9ElWD7dQrLayxVS5c66eswoj-uk8f8",
  authDomain: "guidlinkmeneses.firebaseapp.com",
  databaseURL: "https://guidlinkmeneses-default-rtdb.firebaseio.com",
  projectId: "guidlinkmeneses",
  storageBucket: "guidlinkmeneses.firebasestorage.app",
  messagingSenderId: "510099138838",
  appId: "1:510099138838:web:a2db87b85df399fcda0837"
};

// Init Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);

// Get form fields
const nameField = document.getElementById("name");
const emailField = document.getElementById("email");

// When user logs in, auto-fill their name & email
onAuthStateChanged(auth, async (user) => {
  if (user) {
    emailField.value = user.email;

    try {
      const snapshot = await get(ref(db, "users/" + user.uid));
      if (snapshot.exists()) {
        const userData = snapshot.val();
        nameField.value = userData.fullName || "Unknown Student";
      } else {
        nameField.value = "Unknown Student";
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
      nameField.value = "Unknown Student";
    }
  } else {
    // If no user, redirect to login
    window.location.href = "signin.html";
  }
});
