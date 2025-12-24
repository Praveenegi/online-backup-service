const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

// Configure multer storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, "..", "uploads"));
  },
  filename: function (req, file, cb) {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, unique + "-" + file.originalname);
  }
});

const upload = multer({ storage });

const { uploadFile, getFiles, downloadFile } = require("../controllers/fileController");

router.post("/upload", upload.single("file"), uploadFile);
router.get("/list", getFiles);
router.get("/download/:filename", downloadFile);

module.exports = router;
