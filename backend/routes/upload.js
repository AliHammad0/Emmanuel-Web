
import express from "express";
import {
  upload,
  uploadImage,
} from "../controllers/upload.js";

const uploadRoutes = express.Router();

const uploadSingleImage = (req, res, next) => {
  upload.single("image")(req, res, (error) => {
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    next();
  });
};

uploadRoutes.post("/", uploadSingleImage, uploadImage);

export default uploadRoutes;
