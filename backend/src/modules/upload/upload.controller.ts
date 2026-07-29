import { Request, Response } from "express";

import { uploadImage } from "./upload.service.js";

export const uploadController = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({
        success: false,
        message: "No image uploaded",
      });
      return;
    }

    const result = await uploadImage(req.file.buffer);

    res.status(200).json({
      success: true,
      url: result.secure_url,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Image upload failed",
    });
  }
};