// signin.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-auth.js";
import { getDatabase, ref, query, orderByChild, equalTo, get } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-database.js";

document.addEventListener("DOMContentLoaded", () => {

  // 1️⃣ Firebase config
  const firebaseConfig = {
    apiKey: "AIzaSyAGf9ElWD7dQrLayxVS5c66eswoj-uk8f8",
    authDomain: "guidlinkmeneses.firebaseapp.com",
    databaseURL: "https://guidlinkmeneses-default-rtdb.firebaseio.com",
    projectId: "guidlinkmeneses",
    storageBucket: "guidlinkmeneses.firebasestorage.app",
    messagingSenderId: "510099138838",
    appId: "1:510099138838:web:a2db87b85df399fcda0837"
  };

  // 2️⃣ Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getDatabase(app);

  // Helper: Show message inside form
  function showMessage(form, text, color) {
    let messageEl = form.querySelector("#message");
    if (!messageEl) {
      messageEl = document.createElement("p");
      messageEl.id = "message";
      messageEl.style.marginTop = "10px";
      form.appendChild(messageEl);
    }
    messageEl.style.color = color;
    messageEl.textContent = text;
  }

  // 3️⃣ Student Login
  const studentForm = document.getElementById("studentSigninForm");
  if (studentForm) {
    studentForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const studentId = document.getElementById("studentId").value.trim();
      const password = document.getElementById("studentPassword").value;

      try {
        // Lookup email by studentId
        const usersRef = ref(db, "users");
        const q = query(usersRef, orderByChild("studentId"), equalTo(studentId));
        const snapshot = await get(q);

        if (!snapshot.exists()) throw new Error("❌ Student ID not found!");

        const userData = snapshot.val();
        const uid = Object.keys(userData)[0];
        const email = userData[uid].email;

        // Firebase Auth login
        await signInWithEmailAndPassword(auth, email, password);

        // ✅ Login success → redirect immediately
        window.location.href = "student-dashboard.html";

      } catch (error) {
        showMessage(studentForm, error.message, "red");
        console.error(error);
      }
    });
  }

  // 4️⃣ Admin Login (fixed credentials)
  const adminForm = document.getElementById("adminSigninForm");
  if (adminForm) {
    adminForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const adminEmail = document.getElementById("adminEmail").value.trim();
      const adminPassword = document.getElementById("adminPassword").value;

      // 🔒 Hardcoded admin credentials
      const fixedAdminEmail = "guidelink.bulsumeneses@gmail.com";
      const fixedAdminPassword = "guidelinkmeneses160825"; // ⚠️ change to strong password later

      if (adminEmail === fixedAdminEmail && adminPassword === fixedAdminPassword) {
        // ✅ Admin login success → redirect immediately
        window.location.href = "counselor-dashboard.html";
      } else {
        showMessage(adminForm, "❌ Invalid admin credentials!", "red");
      }
    });
  }
});
