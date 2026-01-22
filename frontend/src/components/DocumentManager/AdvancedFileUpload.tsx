import React, { useState, useRef, useCallback } from 'react';
import { useTheme } from '../../theme/ThemeProvider';
import { PrimaryButton, SecondaryButton, AlertBanner } from '../GovDesignSystem';
import { documentService } from '../../services/documentService';

export interface UploadedFile {
  id: string;
  file: File;
  preview?: string;
  ocrData?: any;
  status: 'uploading' | 'uploaded' | 'processing' | 'verified' | 'error';
  progress?: number;
  error?: string;
}

export interface AdvancedFileUploadProps {
  onFilesUploaded?: (files: UploadedFile[]) => void;
  accept?: string;
  maxSize?: number;
  multiple?: boolean;
  maxFiles?: number;
  onOCRComplete?: (fileId: string, ocrData: any) => void;
}

export const AdvancedFileUpload: React.FC<AdvancedFileUploadProps> = ({
  onFilesUploaded,
  accept = '.pdf,.jpg,.jpeg,.png',
  maxSize = 10 * 1024 * 1024, // 10MB
  multiple = true,
  maxFiles = 10,
  onOCRComplete,
}) => {
  const { theme } = useTheme();
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const fileIdCounter = useRef(0);

  const generateFileId = () => `file-${Date.now()}-${++fileIdCounter.current}`;

  const validateFile = (file: File): string | null => {
    // Size validation
    if (file.size > maxSize) {
      return `File size exceeds ${(maxSize / 1024 / 1024).toFixed(2)}MB limit`;
    }

    // Type validation
    const acceptedTypes = accept.split(',').map((t) => t.trim());
    const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
    if (!acceptedTypes.includes(fileExtension) && !acceptedTypes.some((t) => file.type.match(t))) {
      return `File type not supported. Accepted: ${accept}`;
    }

    return null;
  };

  const createPreview = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target?.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      } else if (file.type === 'application/pdf') {
        // For PDF, we'll use a placeholder or PDF.js in production
        resolve('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2U1ZTdlYiIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IiM2YjcyODAiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5QREYgRmlsZTwvdGV4dD48L3N2Zz4=');
      } else {
        reject(new Error('Unsupported file type for preview'));
      }
    });
  };

  const extractOCRData = async (fileId: string, file: File) => {
    try {
      // Simulate OCR extraction - in production, call actual OCR service
      const mockOCRData = {
        documentType: file.name.includes('aadhaar') ? 'aadhaar_card' : 'other',
        extractedFields: {
          name: 'Extracted Name',
          number: 'Extracted Number',
          dateOfBirth: 'Extracted DOB',
        },
        confidence: 0.95,
      };

      // In production: await documentService.extractDocumentData(documentId)
      
      setFiles((prev) =>
        prev.map((f) =>
          f.id === fileId
            ? { ...f, ocrData: mockOCRData, status: 'verified' as const }
            : f
        )
      );

      onOCRComplete?.(fileId, mockOCRData);
    } catch (error) {
      console.error('OCR extraction failed:', error);
      setFiles((prev) =>
        prev.map((f) =>
          f.id === fileId ? { ...f, status: 'error' as const, error: 'OCR extraction failed' } : f
        )
      );
    }
  };

  const handleFiles = useCallback(async (fileList: FileList | File[]) => {
    const filesArray = Array.from(fileList);
    
    if (files.length + filesArray.length > maxFiles) {
      alert(`Maximum ${maxFiles} files allowed`);
      return;
    }

    const newFiles: UploadedFile[] = [];

    for (const file of filesArray) {
      const error = validateFile(file);
      if (error) {
        alert(`${file.name}: ${error}`);
        continue;
      }

      const fileId = generateFileId();
      const preview = await createPreview(file).catch(() => undefined);

      const uploadFile: UploadedFile = {
        id: fileId,
        file,
        preview,
        status: 'uploading',
        progress: 0,
      };

      newFiles.push(uploadFile);
    }

    setFiles((prev) => [...prev, ...newFiles]);

    // Simulate upload progress
    for (const uploadFile of newFiles) {
      // Simulate upload
      for (let progress = 0; progress <= 100; progress += 10) {
        await new Promise((resolve) => setTimeout(resolve, 100));
        setFiles((prev) =>
          prev.map((f) =>
            f.id === uploadFile.id ? { ...f, progress, status: progress === 100 ? 'uploaded' as const : 'uploading' as const } : f
          )
        );
      }

      // Start OCR processing
      setFiles((prev) =>
        prev.map((f) => (f.id === uploadFile.id ? { ...f, status: 'processing' as const } : f))
      );
      await extractOCRData(uploadFile.id, uploadFile.file);
    }

    setUploading(false);
    onFilesUploaded?.(newFiles);
  }, [files.length, maxFiles, maxSize, accept, onFilesUploaded, onOCRComplete]);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setDragActive(false);

      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        handleFiles(e.dataTransfer.files);
      }
    },
    [handleFiles]
  );

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files.length > 0) {
        handleFiles(e.target.files);
      }
    },
    [handleFiles]
  );

  const removeFile = (fileId: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== fileId));
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  const getStatusColor = (status: UploadedFile['status']): string => {
    const colors: { [key: string]: string } = {
      uploading: theme.colors.status.info,
      uploaded: theme.colors.status.info,
      processing: theme.colors.status.warning,
      verified: theme.colors.status.success,
      error: theme.colors.status.error,
    };
    return colors[status] || theme.colors.neutral.gray500;
  };

  const uploadAreaStyles: React.CSSProperties = {
    border: `2px dashed ${dragActive ? theme.colors.primary.main : theme.colors.border.default}`,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing['2xl'],
    backgroundColor: dragActive ? theme.colors.primary.light + '10' : theme.colors.background.paper,
    textAlign: 'center',
    cursor: 'pointer',
    transition: theme.transitions.fast,
    marginBottom: theme.spacing.lg,
  };

  return (
    <div>
      <div
        style={uploadAreaStyles}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleFileInput}
          style={{ display: 'none' }}
        />
        <div style={{ fontSize: '48px', marginBottom: theme.spacing.md }}>📁</div>
        <p
          style={{
            fontFamily: theme.typography.fontFamily.primary,
            fontSize: theme.typography.fontSize.lg,
            fontWeight: theme.typography.fontWeight.semibold,
            color: theme.colors.text.primary,
            marginBottom: theme.spacing.sm,
          }}
        >
          {dragActive ? 'Drop files here' : 'Drag & drop files or click to browse'}
        </p>
        <p
          style={{
            fontFamily: theme.typography.fontFamily.primary,
            fontSize: theme.typography.fontSize.sm,
            color: theme.colors.text.secondary,
          }}
        >
          Accepted: {accept} (Max {formatFileSize(maxSize)} per file, {maxFiles} files max)
        </p>
      </div>

      {files.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing.md }}>
          {files.map((file) => (
            <FilePreviewCard
              key={file.id}
              file={file}
              onRemove={removeFile}
              formatFileSize={formatFileSize}
              getStatusColor={getStatusColor}
              theme={theme}
            />
          ))}
        </div>
      )}

      {files.length > 0 && (
        <div style={{ display: 'flex', gap: theme.spacing.md, marginTop: theme.spacing.lg }}>
          <PrimaryButton onClick={() => fileInputRef.current?.click()} disabled={uploading}>
            Add More Files
          </PrimaryButton>
          <SecondaryButton onClick={() => setFiles([])}>Clear All</SecondaryButton>
        </div>
      )}
    </div>
  );
};

interface FilePreviewCardProps {
  file: UploadedFile;
  onRemove: (id: string) => void;
  formatFileSize: (bytes: number) => string;
  getStatusColor: (status: UploadedFile['status']) => string;
  theme: any;
}

const FilePreviewCard: React.FC<FilePreviewCardProps> = ({
  file,
  onRemove,
  formatFileSize,
  getStatusColor,
  theme,
}) => {
  const [showPreview, setShowPreview] = useState(false);
  const [showOCR, setShowOCR] = useState(false);

  return (
    <div
      style={{
        border: `1px solid ${theme.colors.border.default}`,
        borderRadius: theme.borderRadius.lg,
        padding: theme.spacing.md,
        backgroundColor: theme.colors.background.default,
        display: 'flex',
        gap: theme.spacing.md,
        alignItems: 'flex-start',
      }}
    >
      {/* Preview Thumbnail */}
      {file.preview && (
        <div
          style={{
            width: '80px',
            height: '80px',
            borderRadius: theme.borderRadius.md,
            overflow: 'hidden',
            flexShrink: 0,
            cursor: 'pointer',
            border: `1px solid ${theme.colors.border.default}`,
          }}
          onClick={() => setShowPreview(true)}
        >
          <img
            src={file.preview}
            alt={file.file.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
      )}

      {/* File Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: theme.spacing.xs }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.base,
                fontWeight: theme.typography.fontWeight.semibold,
                color: theme.colors.text.primary,
                margin: 0,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {file.file.name}
            </p>
            <p
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.sm,
                color: theme.colors.text.secondary,
                margin: `${theme.spacing.xs} 0 0 0`,
              }}
            >
              {formatFileSize(file.file.size)} • {file.file.type}
            </p>
          </div>
          <button
            onClick={() => onRemove(file.id)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '20px',
              color: theme.colors.status.error,
              padding: theme.spacing.xs,
            }}
            aria-label={`Remove ${file.file.name}`}
          >
            ×
          </button>
        </div>

        {/* Progress Bar */}
        {file.status === 'uploading' && file.progress !== undefined && (
          <div
            style={{
              width: '100%',
              height: '4px',
              backgroundColor: theme.colors.neutral.gray200,
              borderRadius: theme.borderRadius.full,
              overflow: 'hidden',
              marginTop: theme.spacing.sm,
            }}
          >
            <div
              style={{
                width: `${file.progress}%`,
                height: '100%',
                backgroundColor: theme.colors.primary.main,
                transition: theme.transitions.fast,
              }}
            />
          </div>
        )}

        {/* Status Badge */}
        <div style={{ display: 'flex', gap: theme.spacing.sm, marginTop: theme.spacing.sm, flexWrap: 'wrap' }}>
          <span
            style={{
              padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
              borderRadius: theme.borderRadius.md,
              backgroundColor: getStatusColor(file.status) + '20',
              color: getStatusColor(file.status),
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.xs,
              fontWeight: theme.typography.fontWeight.medium,
              textTransform: 'capitalize',
            }}
          >
            {file.status}
          </span>
          {file.ocrData && (
            <button
              onClick={() => setShowOCR(!showOCR)}
              style={{
                padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
                borderRadius: theme.borderRadius.md,
                backgroundColor: theme.colors.primary.main + '20',
                color: theme.colors.primary.main,
                border: 'none',
                cursor: 'pointer',
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.xs,
                fontWeight: theme.typography.fontWeight.medium,
              }}
            >
              {showOCR ? 'Hide' : 'Show'} OCR Data
            </button>
          )}
          {file.preview && (
            <button
              onClick={() => setShowPreview(true)}
              style={{
                padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
                borderRadius: theme.borderRadius.md,
                backgroundColor: theme.colors.neutral.gray100,
                color: theme.colors.text.primary,
                border: 'none',
                cursor: 'pointer',
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.xs,
                fontWeight: theme.typography.fontWeight.medium,
              }}
            >
              Preview
            </button>
          )}
        </div>

        {/* OCR Data Display */}
        {showOCR && file.ocrData && (
          <div
            style={{
              marginTop: theme.spacing.md,
              padding: theme.spacing.md,
              backgroundColor: theme.colors.background.paper,
              borderRadius: theme.borderRadius.md,
              border: `1px solid ${theme.colors.border.default}`,
            }}
          >
            <h4
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.sm,
                fontWeight: theme.typography.fontWeight.semibold,
                marginBottom: theme.spacing.sm,
                color: theme.colors.text.primary,
              }}
            >
              Extracted Data (Confidence: {(file.ocrData.confidence * 100).toFixed(0)}%)
            </h4>
            <pre
              style={{
                fontFamily: theme.typography.fontFamily.mono,
                fontSize: theme.typography.fontSize.xs,
                color: theme.colors.text.secondary,
                margin: 0,
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
              }}
            >
              {JSON.stringify(file.ocrData.extractedFields, null, 2)}
            </pre>
          </div>
        )}

        {/* Error Message */}
        {file.error && (
          <AlertBanner
            type="error"
            message={file.error}
            style={{ marginTop: theme.spacing.sm }}
          />
        )}
      </div>

      {/* Preview Modal */}
      {showPreview && file.preview && (
        <PreviewModal
          file={file}
          onClose={() => setShowPreview(false)}
          theme={theme}
        />
      )}
    </div>
  );
};

interface PreviewModalProps {
  file: UploadedFile;
  onClose: () => void;
  theme: any;
}

const PreviewModal: React.FC<PreviewModalProps> = ({ file, onClose, theme }) => {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: theme.spacing.xl,
      }}
      onClick={onClose}
    >
      <div
        style={{
          maxWidth: '90%',
          maxHeight: '90%',
          backgroundColor: theme.colors.background.default,
          borderRadius: theme.borderRadius.lg,
          padding: theme.spacing.lg,
          position: 'relative',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: theme.spacing.md,
            right: theme.spacing.md,
            background: 'none',
            border: 'none',
            fontSize: '24px',
            cursor: 'pointer',
            color: theme.colors.text.primary,
            zIndex: 1,
          }}
          aria-label="Close preview"
        >
          ×
        </button>
        {file.preview && (
          <img
            src={file.preview}
            alt={file.file.name}
            style={{
              maxWidth: '100%',
              maxHeight: '80vh',
              objectFit: 'contain',
            }}
          />
        )}
      </div>
    </div>
  );
};

