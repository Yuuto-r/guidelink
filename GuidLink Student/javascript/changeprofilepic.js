import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-auth.js";
import { getDatabase, ref, update } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-database.js";

const auth = getAuth();
const database = getDatabase();

const profilePicBtn = document.getElementById('profilePicBtn');
const profilePicInput = document.getElementById('profilePicInput');
const profilePicEl = document.getElementById('profilePic');

// Open file picker when profile picture is clicked
profilePicBtn.addEventListener('click', () => {
    profilePicInput.click();
});

// Convert file to Base64
function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result.split(',')[1]); // remove "data:image/...;base64,"
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

// Handle file selection
profilePicInput.addEventListener('change', async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    onAuthStateChanged(auth, async (user) => {
        if (!user) {
            console.error("No user signed in.");
            return;
        }

        try {
            const base64String = await fileToBase64(file);

            // Save Base64 to database
            const userRef = ref(database, `users/${user.uid}`);
            await update(userRef, { profilePic: base64String });

            // Update UI
            profilePicEl.src = `data:${file.type};base64,${base64String}`;
            console.log("Profile picture updated successfully.");
        } catch (err) {
            console.error("Error updating profile picture:", err);
        }
    });
});
