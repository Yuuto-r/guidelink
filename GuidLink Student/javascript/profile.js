import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-auth.js";
import { getDatabase, ref, get } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-database.js";

// Firebase config
const firebaseConfig = {
    apiKey: "AIzaSyAGf9ElWD7dQrLayxVS5c66eswoj-uk8f8",
    authDomain: "guidlinkmeneses.firebaseapp.com",
    databaseURL: "https://guidlinkmeneses-default-rtdb.firebaseio.com",
    projectId: "guidlinkmeneses",
    storageBucket: "guidlinkmeneses.firebasestorage.app",
    messagingSenderId: "510099138838",
    appId: "1:510099138838:web:a2db87b85df399fcda0837"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const database = getDatabase(app);

// DOM Elements
const studentNameEl = document.getElementById("studentName");
const studentIdEl = document.getElementById("studentID");
const studentEmailEl = document.getElementById("studentEmail");
const profilePicEl = document.querySelector('.profile-pic');
const toggleBtn = document.getElementById('toggleSettings');
const accountSettings = document.getElementById('accountSettings');

// Hide account settings initially
accountSettings.style.display = 'none';

// Toggle account settings
toggleBtn.addEventListener('click', () => {
    accountSettings.style.display = accountSettings.style.display === 'none' ? 'block' : 'none';
});

// Fetch and display user info including profile picture
onAuthStateChanged(auth, (user) => {
    if(user){
        studentEmailEl.textContent = user.email;

        const userRef = ref(database, `users/${user.uid}`);
        get(userRef).then((snapshot) => {
            const data = snapshot.exists() ? snapshot.val() : {};

            studentNameEl.textContent = data.fullName || "No Name";
            studentIdEl.textContent = "Student ID: " + (data.studentId || "N/A");

            // Show profile picture or fallback to default
            profilePicEl.src = data.profilePicURL && data.profilePicURL !== "" 
                               ? data.profilePicURL 
                               : "/image/default-profile-picture.png";
        }).catch((err) => console.error(err));
    } else {
        console.log("No user signed in.");
        // Show default picture if no user is signed in
        profilePicEl.src = "/image/default-profile-picture.png";
    }
});
