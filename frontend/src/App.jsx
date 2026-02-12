import axios from "axios";
import React, { useState } from "react";

const App = () => {
  const [singleFile, setSingleFile] = useState(null);
  const [folderFiles, setFolderFiles] = useState([]);

  /* ---------------- SINGLE IMAGE ---------------- */
  const onSingleFileChange = (event) => {
    setSingleFile(event.target.files[0]);
  };

  const uploadSingleImage = () => {
    if (!singleFile) {
      alert("Please select a single image first!");
      return;
    }

    const formData = new FormData();
    formData.append("singleImage", singleFile);

    axios.post("/api/uploadSingle", formData)
      .then(() => alert("Single image uploaded successfully!"))
      .catch((err) => console.log(err));
  };

  /* ---------------- FOLDER UPLOAD ---------------- */
  const onFolderChange = (event) => {
    setFolderFiles(event.target.files);
  };

  const uploadFolder = () => {
    if (folderFiles.length === 0) {
      alert("Please select a folder first!");
      return;
    }

    const formData = new FormData();

    // Append all images from folder
    for (let i = 0; i < folderFiles.length; i++) {
      formData.append("folderImages", folderFiles[i]);
    }

    axios.post("/api/uploadFolder", formData)
      .then(() => alert("Folder uploaded successfully!"))
      .catch((err) => console.log(err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>React Upload: Single Image + Folder</h2>

      {/* ----------- SINGLE IMAGE BUTTON ----------- */}
      <div style={{ marginBottom: "30px" }}>
        <h3>Upload Single Image</h3>

        <input
          type="file"
          accept="image/*"
          onChange={onSingleFileChange}
        />

        <button onClick={uploadSingleImage}>
          Upload Single Image
        </button>
      </div>

      {/* ----------- FOLDER UPLOAD BUTTON ----------- */}
      <div>
        <h3>Upload Entire Folder of Images</h3>

        <input
          type="file"
          webkitdirectory="true"
          directory="true"
          multiple
          accept="image/*"
          onChange={onFolderChange}
        />

        <button onClick={uploadFolder}>
          Upload Folder
        </button>
      </div>
    </div>
  );
};

export default App;
