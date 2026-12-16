import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import multer from 'multer';
import env from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const uploadsDir = path.resolve(__dirname, '../../uploads');

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
]);

const ALLOWED_VIDEO_MIME_TYPES = new Set([
  'video/mp4',
  'video/webm',
  'video/quicktime',
]);

const imageFileFilter = (_req, file, cb) => {
  if (!ALLOWED_IMAGE_MIME_TYPES.has(file.mimetype)) {
    cb(
      new ApiError(
        400,
        'Unsupported file type. Allowed formats: JPEG, PNG, WebP, GIF.'
      )
    );
    return;
  }
  cb(null, true);
};

const videoFileFilter = (_req, file, cb) => {
  if (!ALLOWED_VIDEO_MIME_TYPES.has(file.mimetype)) {
    cb(
      new ApiError(
        400,
        'Unsupported video type. Allowed formats: MP4, WebM, MOV.'
      )
    );
    return;
  }
  cb(null, true);
};

export const uploadImage = multer({
  storage: multer.memoryStorage(),
  fileFilter: imageFileFilter,
  limits: {
    fileSize: env.maxUploadSizeBytes,
    files: 1,
  },
});

export const uploadVideo = multer({
  storage: multer.memoryStorage(),
  fileFilter: videoFileFilter,
  limits: {
    fileSize: 50 * 1024 * 1024,
    files: 1,
  },
});
