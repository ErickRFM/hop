import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError } from '../utils/apiError.js';
import { cloudinary, cloudinaryReady } from '../config/cloudinary.js';

function uploadBuffer(file) {
  const allowedTargets = new Set(['products', 'categories', 'banners']);
  const target = allowedTargets.has(file.target) ? file.target : 'products';
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: `hush-haven/${target}`,
        resource_type: 'image',
        transformation: [{ width: 1400, height: 1400, crop: 'limit', quality: 'auto', fetch_format: 'auto' }]
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );
    stream.end(file.buffer);
  });
}

export const uploadImage = asyncHandler(async (req, res) => {
  if (!req.file) throw new ApiError(422, 'Image file is required');
  if (!cloudinaryReady) throw new ApiError(503, 'Cloudinary is not configured');
  req.file.target = req.query.target;
  const result = await uploadBuffer(req.file);

  res.status(201).json({
    success: true,
    image: {
      url: result.secure_url,
      publicId: result.public_id,
      alt: req.file.originalname
    }
  });
});
