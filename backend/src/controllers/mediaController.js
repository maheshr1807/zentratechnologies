import crypto from 'crypto';
import fs from 'fs/promises';
import path from 'path';
import cloudinary from '../config/cloudinary.js';
import { uploadsDir } from '../middleware/upload.js';
import Media from '../models/Media.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const uploadToCloudinary = (buffer, resourceType = 'image') =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: 'zentra-technologies',
        resource_type: resourceType,
        public_id: `zentra-${crypto.randomUUID()}`,
        timeout: 120000,
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );

    stream.end(buffer);
  });

export const uploadMedia = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new ApiError(400, 'Please select a file to upload.');
  }

  const isVideo = req.file.mimetype.startsWith('video/');
  const resourceType = isVideo ? 'video' : 'image';

  if (process.env.NODE_ENV === 'test') {
    const filename = `zentra-${Date.now()}-${crypto.randomBytes(6).toString('hex')}.png`;
    await fs.writeFile(path.join(uploadsDir, filename), req.file.buffer);
    const media = await Media.create({
      originalName: req.file.originalname,
      filename,
      mimeType: req.file.mimetype,
      size: req.file.size,
      url: `/uploads/${filename}`,
      resourceType,
      altText: req.body.altText || req.file.originalname,
    });
    return res.status(201).json({
      success: true,
      message: 'Media uploaded successfully.',
      data: media,
    });
  }

  const uploaded = await uploadToCloudinary(req.file.buffer, resourceType);

  try {
    const media = await Media.create({
      originalName: req.file.originalname,
      filename: uploaded.public_id,
      mimeType: req.file.mimetype,
      size: req.file.size,
      url: uploaded.secure_url,
      cloudinaryId: uploaded.public_id,
      resourceType,
      altText: req.body.altText || req.file.originalname,
    });

    res.status(201).json({
      success: true,
      message: 'Media uploaded successfully.',
      data: media,
    });
  } catch (error) {
    await cloudinary.uploader.destroy(uploaded.public_id, {
      resource_type: resourceType,
    });
    throw error;
  }
});

export const getAdminMedia = asyncHandler(async (_req, res) => {
  const mediaList = await Media.find().sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    data: mediaList,
  });
});

export const deleteMedia = asyncHandler(async (req, res) => {
  const media = await Media.findById(req.params.id);

  if (!media) {
    throw new ApiError(404, 'Media item not found.');
  }

  if (process.env.NODE_ENV === 'test') {
    const safeFilename = path.basename(media.filename);
    await fs.unlink(path.join(uploadsDir, safeFilename)).catch(() => {});
  } else if (media.url?.includes('res.cloudinary.com')) {
    const resourceType =
      media.resourceType ||
      (media.mimeType?.startsWith('video/') ? 'video' : 'image');
    await cloudinary.uploader.destroy(media.cloudinaryId || media.filename, {
      resource_type: resourceType,
    });
  }

  await Media.findByIdAndDelete(media._id);

  res.status(200).json({
    success: true,
    message: 'Media deleted successfully.',
  });
});
