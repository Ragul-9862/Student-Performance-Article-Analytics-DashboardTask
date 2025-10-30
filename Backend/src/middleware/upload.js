const multer = require('multer');
const path = require('path');
const fs = require('fs');

const UPLOAD_DIR = process.env.UPLOAD_DIR || './uploads';
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const name = `${Date.now()}-${Math.random().toString(36).substr(2,6)}${ext}`;
    cb(null, name);
  }
});

const fileFilter = (req, file, cb) => {
  // allow images, videos and 3d object files (glb/gltf)
  const allowed = /image|video|gltf|glb/;
  if (allowed.test(file.mimetype) || /(\.glb|\.gltf)$/i.test(file.originalname)) cb(null, true);
  else cb(null, false);
};

const upload = multer({ storage, fileFilter, limits: { fileSize: 50 * 1024 * 1024 } });

module.exports = upload;
