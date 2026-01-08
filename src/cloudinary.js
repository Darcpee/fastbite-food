const cloudinary = require("cloudinary").v2;
const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");

// 🔹 Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.API_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET,
});

// 🔹 Create storage engine
const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "fastbite_menu_items", // folder name in Cloudinary
    allowed_formats: ["jpg", "jpeg", "png"],
  },
});

// 🔹 Create upload middleware
const upload = multer({ storage });

// Export properly 👇
module.exports = { upload, cloudinary };

