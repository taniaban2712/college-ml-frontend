const express = require("express");
const mongoose = require("mongoose");
const multer = require("multer");
require("dotenv").config();
const cors = require("cors");
const SingleImage = require("./models/SingleImage");
const MultipleImage = require("./models/MultipleImage");

const fs = require("fs");

// Ensure uploads directory exists
if (!fs.existsSync("./uploads")) {
  fs.mkdirSync("./uploads");
}

const app = express();
app.use(cors());
app.use(express.json());

/* ------------------- MongoDB Connection ------------------- */

const dbURI = process.env.MONGO_DB_URI;
console.log("Database URL:", dbURI)

mongoose
  .connect(dbURI, {
    dbName: 'mldatasets', // Explicitly naming your DB helps avoid resolution errors
  })
  .then(() => console.log("✅ MongoDB Atlas Connected Successfully!"))
  .catch((err) => {
    console.error("❌ MongoDB Connection Failed:");
    console.error("Error Name:", err.name);
    console.error("Message:", err.message);
  });


/* ------------------- Multer Storage Setup ------------------- */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // save images in uploads folder
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

/* ========================================================= */
/*                  SINGLE IMAGE UPLOAD API                  */
/* ========================================================= */

app.post(
  "/api/uploadSingle",
  upload.single("singleImage"),
  async (req, res) => {
    try {
      const newSingle = new SingleImage({
        filename: req.file.filename,
        filepath: req.file.path,
      });

      await newSingle.save();

      res.status(200).json({
        message: "Single Image Uploaded Successfully",
        image: newSingle,
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);


/* ========================================================= */
/*                  FOLDER UPLOAD API (MULTIPLE)             */
/* ========================================================= */


app.post(
  "/api/uploadFolder",
  upload.array("folderImages"),
  async (req, res) => {
    try {
      const files = req.files;

      // Convert all files into array format
      const imageArray = files.map((file) => ({
        filename: file.filename,
        filepath: file.path,
      }));

      const newFolderUpload = new MultipleImage({
        folderName: "TrainingDatasetFolder",
        images: imageArray,
      });

      await newFolderUpload.save();

      res.status(200).json({
        message: "Folder Uploaded Successfully",
        folderData: newFolderUpload,
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
);


/* ------------------- Server Start ------------------- */
app.listen(5000, () => console.log("Server running on port 5000"));
app.use("/uploads", express.static("uploads"));
