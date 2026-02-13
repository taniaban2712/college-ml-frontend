import axios from "axios";
import React, { useState } from "react";

const App = () => {
  const [singleFile, setSingleFile] = useState(null);
  const [folderFiles, setFolderFiles] = useState([]);

  /* ========================================================= */
  /*                  SINGLE IMAGE UPLOAD                      */
  /* ========================================================= */

  const onSingleFileChange = (event) => {
    setSingleFile(event.target.files[0]);
  };

  const uploadSingleImage = async () => {
    if (!singleFile) {
      alert("❌ Please select a single image first!");
      return;
    }

    const formData = new FormData();
    formData.append("singleImage", singleFile);

    try {
      const res = await axios.post(
        "/api/uploadSingle",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("✅ Single Image Uploaded Successfully!");
      console.log("Response:", res.data);
    } catch (error) {
      console.error("Single Upload Error:", error);
      alert("❌ Single Image Upload Failed!");
    }
  };

  /* ========================================================= */
  /*                  FOLDER UPLOAD (MULTIPLE IMAGES)          */
  /* ========================================================= */

  const onFolderChange = (event) => {
    setFolderFiles(event.target.files);
  };

  const uploadFolder = async () => {
    if (folderFiles.length === 0) {
      alert("❌ Please select a folder first!");
      return;
    }

    const formData = new FormData();

    // Append all images in folder
    for (let i = 0; i < folderFiles.length; i++) {
      formData.append("folderImages", folderFiles[i]);
    }

    try {
      const res = await axios.post(
        "/api/uploadFolder",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("✅ Folder Uploaded Successfully!");
      console.log("Response:", res.data);
    } catch (error) {
      console.error("Folder Upload Error:", error);
      alert("❌ Folder Upload Failed!");
    }
  };

  /* ========================================================= */
  /*                         UI                               */
  /* ========================================================= */

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h2>📤 Upload Images to MongoDB</h2>

      {/* ---------------- SINGLE IMAGE ---------------- */}
      <div style={{ marginBottom: "40px" }}>
        <h3>Upload One Single Image</h3>

        <input
          type="file"
          accept="image/*"
          onChange={onSingleFileChange}
        />

        <br />
        <br />

        <button onClick={uploadSingleImage}>
          Upload Single Image
        </button>

        {singleFile && (
          <p>
            Selected File: <b>{singleFile.name}</b>
          </p>
        )}
      </div>

      {/* ---------------- FOLDER UPLOAD ---------------- */}
      <div>
        <h3>Upload Entire Folder of Images</h3>

        <input
          type="file"
          multiple
          accept="image/*"
          webkitdirectory="true"
          onChange={onFolderChange}
        />

        <br />
        <br />

        <button onClick={uploadFolder}>
          Upload Folder
        </button>

        {folderFiles.length > 0 && (
          <p>
            Selected Folder Images: <b>{folderFiles.length}</b>
          </p>
        )}
      </div>
    </div>
  );
};

export default App;
