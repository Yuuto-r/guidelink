document.addEventListener("DOMContentLoaded", function() {
  const firebaseConfig = {
    apiKey: "AIzaSyAGf9ElWD7dQrLayxVS5c66eswoj-uk8f8",
    authDomain: "guidlinkmeneses.firebaseapp.com",
    databaseURL: "https://guidlinkmeneses-default-rtdb.firebaseio.com",
    projectId: "guidlinkmeneses",
    storageBucket: "guidlinkmeneses.firebasestorage.app",
    messagingSenderId: "510099138838",
    appId: "1:510099138838:web:a2db87b85df399fcda0837"
  };

  firebase.initializeApp(firebaseConfig);
  const auth = firebase.auth();
  const db = firebase.database();

  const registerForm = document.getElementById("registerForm");
  const messageEl = document.getElementById("message");

  registerForm.addEventListener("submit", function(e) {
    e.preventDefault();


    const fullName = document.getElementById("fullname").value.trim();
    const studentId = document.getElementById("student_id").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const course = document.getElementById("course").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm_password").value;

    if (password !== confirmPassword) {
      messageEl.style.color = "red";
      messageEl.textContent = "Passwords do not match!";
      return;
    }

    auth.createUserWithEmailAndPassword(email, password)
      .then(userCredential => {
        const user = userCredential.user;
        console.log("User created with UID:", user.uid);

        return db.ref('users/' + user.uid).set({
          fullName,
          studentId,
          email,
          phone,
          course,
          role: "student",
          createdAt: new Date().toISOString()
        });
      })
      .then(() => {
        console.log("Data saved in Realtime Database successfully!");
        messageEl.style.color = "green";
        messageEl.textContent = "Registration successful! Redirecting...";

        setTimeout(() => {
          window.location.href = "signin.html";
        }, 1500);
      })
      .catch(error => {
        console.error("Registration failed:", error);
        messageEl.style.color = "red";
        messageEl.textContent = error.message;
      });
  });
});
