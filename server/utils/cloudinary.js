const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const multer = require("multer");
require("dotenv").config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = new CloudinaryStorage({
  cloudinary,
  params: async (req, file) => {
    let folder = "college-portal/";
    if (file.fieldname === "profileImage") folder += "profiles";
    if (file.fieldname === "resumeFile") folder += "resumes";
    return {
      folder,
      resource_type: file.fieldname === "resumeFile" ? "raw" : "image",
      public_id: `${Date.now()}-${file.originalname}`,
    };
  },
});

const parser = multer({ storage });

module.exports = { cloudinary, parser };