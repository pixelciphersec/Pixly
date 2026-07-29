import { UploadApiResponse } from "cloudinary";
import streamifier from "streamifier";

import cloudinary from "../../config/cloudinary.js";

export const uploadImage = (
  fileBuffer: Buffer
): Promise<UploadApiResponse> => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "pixly",
      },
      (error, result) => {
        if (error) {
          return reject(error);
        }

        resolve(result!);
      }
    );

    streamifier.createReadStream(fileBuffer).pipe(stream);
  });
};