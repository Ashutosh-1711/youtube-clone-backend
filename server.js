const express = require("express");
const multer = require("multer");
const cors = require("cors");
const fs = require("fs");//added to read uploads/
const path = require("path");//added to read uploads/


const app = express();
app.use(cors());
//aded for uploaded video display
app.use("/uploads", express.static("uploads"));

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

// Upload API
app.post("/upload", upload.single("video"), (req, res) => {
  res.json({
    message: "Video uploaded successfully",
    file: req.file
  });
});


//added Reads uploads/ folder filters video files Sends array like: ["video1.mp4", "video2.mp4"]
app.get("/videos", (req, res) => {
  const uploadDir = path.join(__dirname, "uploads");

  fs.readdir(uploadDir, (err, files) => {
    if (err) {
      return res.status(500).json({ error: "Failed to read videos" });
    }

    const videos = files.filter(file =>
      file.endsWith(".mp4") || file.endsWith(".webm") || file.endsWith(".mov")
    );

    res.json(videos);
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

