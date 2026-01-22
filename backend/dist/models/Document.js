"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importStar(require("mongoose"));
const DocumentSchema = new mongoose_1.Schema({
    docId: {
        type: String,
        required: true,
        unique: true,
        index: true,
    },
    name: {
        type: String,
        enum: [
            'birth_certificate',
            'pan_card',
            'aadhaar_card',
            'passport',
            'driving_license',
            'voter_id',
            'address_proof',
            'identity_proof',
            'other',
        ],
        required: true,
    },
    type: {
        type: String,
        enum: ['pdf', 'image'],
        required: true,
    },
    verified: {
        type: Boolean,
        required: true,
        default: false,
    },
    verificationDate: {
        type: Date,
    },
    issuer: {
        type: String,
        required: true,
        trim: true,
    },
    uploadedBy: {
        type: String,
        required: true,
        ref: 'User',
        index: true,
    },
    fileUrl: {
        type: String,
        required: true,
    },
    fileSize: {
        type: Number,
        required: true,
        min: 0,
    },
    mimeType: {
        type: String,
        required: true,
    },
    metadata: {
        type: mongoose_1.Schema.Types.Mixed,
        default: {},
    },
}, {
    timestamps: true,
    collection: 'documents',
});
// Indexes for better query performance
DocumentSchema.index({ docId: 1 });
DocumentSchema.index({ uploadedBy: 1 });
DocumentSchema.index({ verified: 1 });
DocumentSchema.index({ name: 1 });
DocumentSchema.index({ issuer: 1 });
DocumentSchema.index({ createdAt: -1 });
// Pre-save hook to generate docId
DocumentSchema.pre('save', async function () {
    if (!this.isNew || this.docId) {
        return;
    }
    // Generate unique document ID: DOC-YYYYMMDD-XXXX
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    // Get count of documents today
    const count = await mongoose_1.default.model('Document').countDocuments({
        docId: new RegExp(`^DOC-${year}${month}${day}-`),
    });
    const sequence = String(count + 1).padStart(4, '0');
    this.docId = `DOC-${year}${month}${day}-${sequence}`;
});
// Method to verify document
DocumentSchema.methods.verify = function (issuer) {
    this.verified = true;
    this.verificationDate = new Date();
    this.issuer = issuer;
    return this.save();
};
// Method to unverify document
DocumentSchema.methods.unverify = function () {
    this.verified = false;
    this.verificationDate = undefined;
    return this.save();
};
// Virtual for file extension
DocumentSchema.virtual('fileExtension').get(function () {
    if (this.type === 'pdf')
        return 'pdf';
    if (this.mimeType.includes('jpeg') || this.mimeType.includes('jpg'))
        return 'jpg';
    if (this.mimeType.includes('png'))
        return 'png';
    return 'unknown';
});
// Virtual for formatted file size
DocumentSchema.virtual('formattedFileSize').get(function () {
    const bytes = this.fileSize;
    if (bytes === 0)
        return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
});
const Document = mongoose_1.default.model('Document', DocumentSchema);
exports.default = Document;
//# sourceMappingURL=Document.js.map