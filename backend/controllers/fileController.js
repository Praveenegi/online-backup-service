const File = require("../models/File");
const jwt = require("jsonwebtoken");
const { jwtSecret } = require("../config");
const path = require("path");

function getUserFromToken(req) {
  const auth = req.headers.authorization;
  if (!auth) return null;
  const parts = auth.split(" ");
  if (parts.length !== 2) return null;
  const token = parts[1];
  try {
    return jwt.verify(token, jwtSecret);
  } catch (err) {
    return null;
  }
}

exports.uploadFile = async (req, res) => {
  try {
    const decoded = getUserFromToken(req);
    if (!decoded) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    await File.create({
      filename: req.file.filename,
      originalName: req.file.originalname,
      uploadedBy: decoded.username
    });

    res.json({ message: "File uploaded successfully" });
  } catch (err) {
    console.error("Upload error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getFiles = async (req, res) => {
  try {
    const decoded = getUserFromToken(req);
    if (!decoded) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const files = await File.find({ uploadedBy: decoded.username }).sort({ uploadDate: -1 });
    res.json(files);
  } catch (err) {
    console.error("Get files error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.downloadFile = async (req, res) => {
  try {
    const decoded = getUserFromToken(req);
    if (!decoded) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const fileDoc = await File.findOne({ filename: req.params.filename, uploadedBy: decoded.username });
    if (!fileDoc) {
      return res.status(404).json({ message: "File not found" });
    }

    const filePath = path.join(__dirname, "..", "uploads", fileDoc.filename);
    res.download(filePath, fileDoc.originalName);

  } catch (err) {
    console.error("Download error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
