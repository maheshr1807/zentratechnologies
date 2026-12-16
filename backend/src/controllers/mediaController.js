import fs from 'fs/promises';
import path from 'path';
import Media from '../models/Media.js';
import { uploadsDir } from '../middleware/upload.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const uploadMedia = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new ApiError(400, 'Please select a file to upload.');
  }

  const media = await Media.create({
    originalName: req.file.originalname,
    filename: req.file.filename,
    mimeType: req.file.mimetype,
    size: req.file.size,
    url: `/uploads/${req.file.filename}`,
    altText: req.body.altText || req.file.originalname,
  });

  res.status(201).json({
    success: true,
    message: 'Media uploaded successfully.',
    data: media,
  });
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

  const safeFilename = path.basename(media.filename);
  const filePath = path.join(uploadsDir, safeFilename);
  try {
    await fs.unlink(filePath);
  } catch (err) {
    if (err.code !== 'ENOENT') {
      console.warn('Warning removing media file:', err.message);
    }
  }

  await Media.findByIdAndDelete(media._id);

  res.status(200).json({
    success: true,
    message: 'Image deleted successfully.',
  });
});

