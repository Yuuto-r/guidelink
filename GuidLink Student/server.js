import express from "express";
import multer from "multer";
import cors from "cors";
import path from "path";

const app = express();
app.use(cors());
app.use(express.static("uploads")); // serve uploaded images

// Multer configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, "uploads/"),
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

// POST endpoint for profile picture
app.post("/uploadProfilePic", upload.single("profilePic"), (req, res) => {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    // Build file URL
    const fileUrl = `http://localhost:5000/${req.file.filename}`;

    // Return file URL
    res.json({ url: fileUrl });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
