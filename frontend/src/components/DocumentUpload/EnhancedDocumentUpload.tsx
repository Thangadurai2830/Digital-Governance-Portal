import React, { useState, useRef } from 'react';
import { useTheme } from '../../theme/ThemeProvider';

export interface DocumentFile {
  id: string;
  file: File;
  preview?: string;
  type: string;
  size: number;
  uploadProgress?: number;
  error?: string;
}

export interface EnhancedDocumentUploadProps {
  label: string;
  required?: boolean;
  description?: string;
  acceptedFormats?: string[];
  maxSizeMB?: number;
  maxFiles?: number;
  documents: DocumentFile[];
  onDocumentsChange: (documents: DocumentFile[]) => void;
}

export const EnhancedDocumentUpload: React.FC<EnhancedDocumentUploadProps> = ({
  label,
  required = false,
  description,
  acceptedFormats = ['.pdf', '.jpg', '.jpeg', '.png'],
  maxSizeMB = 5,
  maxFiles = 5,
  documents,
  onDocumentsChange,
}) => {
  const { theme } = useTheme();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState('');

  const validateFile = (file: File): string | null => {
    // Check file size
    const sizeInMB = file.size / (1024 * 1024);
    if (sizeInMB > maxSizeMB) {
      return `File size exceeds ${maxSizeMB}MB limit`;
    }

    // Check file type
    const fileExt = '.' + file.name.split('.').pop()?.toLowerCase();
    if (!acceptedFormats.includes(fileExt)) {
      return `File type not supported. Accepted: ${acceptedFormats.join(', ')}`;
    }

    return null;
  };

  const handleFileSelect = async (files: FileList | null) => {
    if (!files || files.length === 0) return;

    setError('');

    // Check max files limit
    if (documents.length + files.length > maxFiles) {
      setError(`Maximum ${maxFiles} files allowed`);
      return;
    }

    const newDocuments: DocumentFile[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      
      // Validate file
      const validationError = validateFile(file);
      if (validationError) {
        setError(validationError);
        continue;
      }

      // Create document object
      const doc: DocumentFile = {
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        file,
        type: file.type,
        size: file.size,
        uploadProgress: 0,
      };

      // Create preview for images
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          doc.preview = e.target?.result as string;
          onDocumentsChange([...documents, ...newDocuments, doc]);
        };
        reader.readAsDataURL(file);
      } else {
        newDocuments.push(doc);
      }
    }

    if (newDocuments.length > 0) {
      onDocumentsChange([...documents, ...newDocuments]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    handleFileSelect(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const removeDocument = (id: string) => {
    onDocumentsChange(documents.filter((doc) => doc.id !== id));
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  const getFileIcon = (type: string): string => {
    if (type.includes('pdf')) return '📄';
    if (type.includes('image')) return '🖼️';
    if (type.includes('document') || type.includes('word')) return '📝';
    return '📎';
  };

  const labelStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.sm,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.sm,
    display: 'block',
  };

  const dropzoneStyles: React.CSSProperties = {
    border: `2px dashed ${dragOver ? theme.colors.primary.main : theme.colors.border.default}`,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing['3xl'],
    textAlign: 'center',
    cursor: 'pointer',
    backgroundColor: dragOver ? `${theme.colors.primary.light}10` : theme.colors.background.paper,
    transition: theme.transitions.fast,
  };

  const documentGridStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: theme.spacing.md,
    marginTop: theme.spacing.md,
  };

  const documentCardStyles: React.CSSProperties = {
    position: 'relative',
    padding: theme.spacing.md,
    border: `2px solid ${theme.colors.border.default}`,
    borderRadius: theme.borderRadius.lg,
    backgroundColor: theme.colors.background.paper,
    transition: theme.transitions.fast,
  };

  const errorStyles: React.CSSProperties = {
    color: theme.colors.status.error,
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.primary,
    marginTop: theme.spacing.sm,
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.xs,
  };

  return (
    <div>
      <label style={labelStyles}>
        {required && <span style={{ color: theme.colors.status.error }}>* </span>}
        {label}
      </label>

      {description && (
        <p
          style={{
            fontFamily: theme.typography.fontFamily.primary,
            fontSize: theme.typography.fontSize.sm,
            color: theme.colors.text.secondary,
            marginBottom: theme.spacing.md,
          }}
        >
          {description}
        </p>
      )}

      <div
        style={dropzoneStyles}
        onClick={() => fileInputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onMouseEnter={(e) => {
          if (!dragOver) {
            e.currentTarget.style.borderColor = theme.colors.primary.light;
            e.currentTarget.style.backgroundColor = `${theme.colors.primary.light}05`;
          }
        }}
        onMouseLeave={(e) => {
          if (!dragOver) {
            e.currentTarget.style.borderColor = theme.colors.border.default;
            e.currentTarget.style.backgroundColor = theme.colors.background.paper;
          }
        }}
      >
        <div style={{ fontSize: '48px', marginBottom: theme.spacing.md }}>
          {dragOver ? '📥' : '📤'}
        </div>
        <p
          style={{
            fontFamily: theme.typography.fontFamily.primary,
            fontSize: theme.typography.fontSize.base,
            fontWeight: theme.typography.fontWeight.semibold,
            color: theme.colors.text.primary,
            marginBottom: theme.spacing.sm,
          }}
        >
          {dragOver ? 'Drop files here' : 'Click to upload or drag and drop'}
        </p>
        <p
          style={{
            fontFamily: theme.typography.fontFamily.primary,
            fontSize: theme.typography.fontSize.sm,
            color: theme.colors.text.secondary,
          }}
        >
          {acceptedFormats.join(', ')} (Max {maxSizeMB}MB per file)
        </p>
        <p
          style={{
            fontFamily: theme.typography.fontFamily.primary,
            fontSize: theme.typography.fontSize.xs,
            color: theme.colors.text.secondary,
            marginTop: theme.spacing.xs,
          }}
        >
          {documents.length} of {maxFiles} files uploaded
        </p>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept={acceptedFormats.join(',')}
        style={{ display: 'none' }}
        onChange={(e) => handleFileSelect(e.target.files)}
      />

      {error && (
        <div style={errorStyles}>
          <span>⚠️</span>
          {error}
        </div>
      )}

      {/* Documents List */}
      {documents.length > 0 && (
        <div style={documentGridStyles}>
          {documents.map((doc) => (
            <div
              key={doc.id}
              style={documentCardStyles}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = theme.shadows.md;
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              {/* Remove button */}
              <button
                type="button"
                onClick={() => removeDocument(doc.id)}
                style={{
                  position: 'absolute',
                  top: theme.spacing.xs,
                  right: theme.spacing.xs,
                  background: theme.colors.status.error,
                  color: theme.colors.text.inverse,
                  border: 'none',
                  borderRadius: theme.borderRadius.full,
                  width: '24px',
                  height: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: theme.typography.fontWeight.bold,
                  transition: theme.transitions.fast,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.1)';
                  e.currentTarget.style.backgroundColor = '#DC2626';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.backgroundColor = theme.colors.status.error;
                }}
                title="Remove file"
              >
                ×
              </button>

              {/* Preview or icon */}
              <div
                style={{
                  width: '100%',
                  height: '120px',
                  marginBottom: theme.spacing.md,
                  borderRadius: theme.borderRadius.md,
                  overflow: 'hidden',
                  backgroundColor: theme.colors.neutral.gray100,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {doc.preview ? (
                  <img
                    src={doc.preview}
                    alt={doc.file.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    }}
                  />
                ) : (
                  <div style={{ fontSize: '48px' }}>{getFileIcon(doc.type)}</div>
                )}
              </div>

              {/* File info */}
              <p
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.sm,
                  fontWeight: theme.typography.fontWeight.semibold,
                  color: theme.colors.text.primary,
                  marginBottom: theme.spacing.xs,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
                title={doc.file.name}
              >
                {doc.file.name}
              </p>
              <p
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.xs,
                  color: theme.colors.text.secondary,
                }}
              >
                {formatFileSize(doc.size)}
              </p>

              {/* Success indicator */}
              <div
                style={{
                  marginTop: theme.spacing.sm,
                  padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
                  backgroundColor: `${theme.colors.status.success}10`,
                  color: theme.colors.status.success,
                  borderRadius: theme.borderRadius.sm,
                  fontSize: theme.typography.fontSize.xs,
                  textAlign: 'center',
                  fontWeight: theme.typography.fontWeight.semibold,
                }}
              >
                ✓ Ready to upload
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

