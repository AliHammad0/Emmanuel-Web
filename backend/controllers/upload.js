
import cloudinary from "../config/cloudinary.js";
import multer from "multer";
import { Readable } from "stream";

const storage = multer.memoryStorage();

export const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  },
});

export const uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select an image",
      });
    }

    const stream = cloudinary.uploader.upload_stream(
      { folder: "etechcore" },
      (error, result) => {
        if (error) {
          return res.status(500).json({
            success: false,
            message: "Image upload failed",
          });
        }

        return res.status(200).json({
          success: true,
          message: "Image uploaded successfully",
          imageUrl: result.secure_url,
          publicId: result.public_id,
        });
      }
    );

    Readable.from(req.file.buffer).pipe(stream);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
