import { Response } from 'express';
import User from '../models/User';
import Document from '../models/Document';
import { AuthRequest } from '../middleware/auth';
import { auditService } from '../services/auditService';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    const uploadDir = 'uploads/documents';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (_req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  },
});

const fileFilter = (_req: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  // Allow PDF and images
  const allowedTypes = /jpeg|jpg|png|pdf/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error('Only PDF and image files are allowed'));
  }
};

export const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
  },
  fileFilter,
});

/**
 * Get user profile
 */
export const getProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({
        error: {
          code: 'UNAUTHORIZED',
          message: 'Authentication required.',
        },
      });
      return;
    }

    const user = await User.findById(req.user.userId);

    if (!user) {
      res.status(404).json({
        error: {
          code: 'USER_NOT_FOUND',
          message: 'User not found.',
        },
      });
      return;
    }

    // Remove sensitive data
    const userResponse: any = user.toObject();
    delete userResponse.password;
    delete userResponse.refreshToken;

    res.json({
      message: 'Profile retrieved successfully',
      data: {
        user: userResponse,
      },
    });
  } catch (error) {
    res.status(500).json({
      error: {
        code: 'PROFILE_ERROR',
        message: error instanceof Error ? error.message : 'Failed to retrieve profile.',
      },
    });
  }
};

/**
 * Update user profile
 */
export const updateProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({
        error: {
          code: 'UNAUTHORIZED',
          message: 'Authentication required.',
        },
      });
      return;
    }

    const user = await User.findById(req.user.userId);

    if (!user) {
      res.status(404).json({
        error: {
          code: 'USER_NOT_FOUND',
          message: 'User not found.',
        },
      });
      return;
    }

    const { profile } = req.body;

    // Update profile fields
    if (profile) {
      if (profile.firstName) user.profile.firstName = profile.firstName;
      if (profile.lastName) user.profile.lastName = profile.lastName;
      if (profile.phone) user.profile.phone = profile.phone;
      if (profile.address) {
        if (profile.address.street) user.profile.address.street = profile.address.street;
        if (profile.address.city) user.profile.address.city = profile.address.city;
        if (profile.address.state) user.profile.address.state = profile.address.state;
        if (profile.address.pincode) user.profile.address.pincode = profile.address.pincode;
        if (profile.address.country) user.profile.address.country = profile.address.country;
      }
    }

    await user.save();

    // Remove sensitive data
    const userResponse: any = user.toObject();
    delete userResponse.password;
    delete userResponse.refreshToken;

    res.json({
      message: 'Profile updated successfully',
      data: {
        user: userResponse,
      },
    });
  } catch (error) {
    res.status(500).json({
      error: {
        code: 'UPDATE_PROFILE_ERROR',
        message: error instanceof Error ? error.message : 'Failed to update profile.',
      },
    });
  }
};

/**
 * Get user's verified documents
 */
export const getDocuments = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({
        error: {
          code: 'UNAUTHORIZED',
          message: 'Authentication required.',
        },
      });
      return;
    }

    const documents = await Document.find({
      uploadedBy: req.user.userId,
    }).sort({ createdAt: -1 });

    res.json({
      message: 'Documents retrieved successfully',
      data: {
        documents,
        count: documents.length,
      },
    });
  } catch (error) {
    res.status(500).json({
      error: {
        code: 'DOCUMENTS_ERROR',
        message: error instanceof Error ? error.message : 'Failed to retrieve documents.',
      },
    });
  }
};

/**
 * Upload document
 */
export const uploadDocument = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({
        error: {
          code: 'UNAUTHORIZED',
          message: 'Authentication required.',
        },
      });
      return;
    }

    if (!req.file) {
      res.status(400).json({
        error: {
          code: 'VALIDATION_ERROR',
          message: 'No file uploaded.',
        },
      });
      return;
    }

    const { name, issuer } = req.body;

    if (!name || !issuer) {
      res.status(400).json({
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Document name and issuer are required.',
        },
      });
      return;
    }

    // Determine document type
    const fileExtension = path.extname(req.file.originalname).toLowerCase();
    const type = fileExtension === '.pdf' ? 'pdf' : 'image';

    // Create document record
    const document = new Document({
      name,
      type,
      issuer,
      uploadedBy: req.user.userId,
      fileUrl: `/uploads/documents/${req.file.filename}`,
      fileSize: req.file.size,
      mimeType: req.file.mimetype,
      verified: false,
    });

    await document.save();

    // Log file upload
    await auditService.logFileUpload(
      req,
      req.user!.userId,
      document._id.toString(),
      req.file.originalname,
      req.file.size
    );

    res.status(201).json({
      message: 'Document uploaded successfully',
      data: {
        document,
      },
    });
  } catch (error) {
    res.status(500).json({
      error: {
        code: 'UPLOAD_ERROR',
        message: error instanceof Error ? error.message : 'Failed to upload document.',
      },
    });
  }
};

/**
 * Delete document
 */
export const deleteDocument = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({
        error: {
          code: 'UNAUTHORIZED',
          message: 'Authentication required.',
        },
      });
      return;
    }

    const { id } = req.params;

    const document = await Document.findById(id);

    if (!document) {
      res.status(404).json({
        error: {
          code: 'DOCUMENT_NOT_FOUND',
          message: 'Document not found.',
        },
      });
      return;
    }

    // Check if user owns the document
    if (document.uploadedBy.toString() !== req.user.userId) {
      res.status(403).json({
        error: {
          code: 'FORBIDDEN',
          message: 'You do not have permission to delete this document.',
        },
      });
      return;
    }

    // Delete file from filesystem
    if (document.fileUrl) {
      const filePath = path.join(process.cwd(), document.fileUrl);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    // Delete document record
    await Document.findByIdAndDelete(id);

    res.json({
      message: 'Document deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      error: {
        code: 'DELETE_ERROR',
        message: error instanceof Error ? error.message : 'Failed to delete document.',
      },
    });
  }
};

