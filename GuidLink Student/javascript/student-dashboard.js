// student-dashboard.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-auth.js";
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

const studentNameElement = document.querySelector(".student-name");

// Check if logged in
onAuthStateChanged(auth, async (user) => {
  if (user) {
    const userRef = ref(db, "users/" + user.uid);
    const snapshot = await get(userRef);

    if (snapshot.exists()) {
      const userData = snapshot.val();
      // ✅ Use fullName from database
      studentNameElement.textContent = userData.fullName || "Student";
    } else {
      studentNameElement.textContent = "Student";
    }
  } else {
    window.location.href = "signin.html";
  }
});

// Logout button
const logoutBtn = document.querySelector(".fa-sign-out-alt")?.closest("a");
if (logoutBtn) {
  logoutBtn.addEventListener("click", async (e) => {
    e.preventDefault();
    await signOut(auth);
    window.location.href = "signin.html";
  });
}
    