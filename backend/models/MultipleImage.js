const mongoose = require("mongoose");

const multipleImageSchema = new mongoose.Schema({
  folderName: {
    type: String,
    default: "Unknown Folder",
  },

  images: [
    {
      filename: String,
      filepath: String,
    },
  ],

  uploadedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("MultipleImage", multipleImageSchema);
