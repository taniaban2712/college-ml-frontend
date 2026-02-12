const express = require("express");
const mongoose = require("mongoose");
const multer = require("multer");
const cors = require("cors");
const Image = require("./models/Image");

const app = express();
app.use(cors());
app.use(express.json());

/* ------------------- MongoDB Connection ------------------- */
mongoose
  .connect("mongodb://127.0.0.1:27017/imageUploadDB") // connect
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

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

app.post("/api/uploadSingle", upload.single("singleImage"), async (req, res) => {
  try {
    const newImage = new Image({
      filename: req.file.filename,
      filepath: req.file.path,
    });

    await newImage.save();

    res.status(200).json({
      message: "Single Image Uploaded Successfully",
      image: newImage,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* ========================================================= */
/*                  FOLDER UPLOAD API (MULTIPLE)             */
/* ========================================================= */

app.post("/api/uploadFolder", upload.array("folderImages"), async (req, res) => {
  try {
    const files = req.files;

    const savedImages = [];

    for (let file of files) {
      const newImage = new Image({
        filename: file.filename,
        filepath: file.path,
      });

      await newImage.save();
      savedImages.push(newImage);
    }

    res.status(200).json({
      message: "Folder Images Uploaded Successfully",
      images: savedImages,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* ------------------- Server Start ------------------- */
app.listen(5000, () => console.log("Server running on port 5000"));
app.use("/uploads", express.static("uploads"));
