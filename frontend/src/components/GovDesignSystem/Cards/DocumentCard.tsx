import React, { HTMLAttributes } from 'react';
import { useTheme } from '../../../theme/ThemeProvider';
import { IconButton } from '../Button';

export interface DocumentCardProps extends HTMLAttributes<HTMLDivElement> {
  docId: string;
  name: string;
  type: 'pdf' | 'image';
  verified: boolean;
  verificationDate?: string;
  issuer: string;
  fileSize: number;
  onView?: (docId: string) => void;
  onDelete?: (docId: string) => void;
}

export const DocumentCard: React.FC<DocumentCardProps> = ({
  docId,
  name,
  type,
  verified,
  verificationDate,
  issuer,
  fileSize,
  onView,
  onDelete,
  className = '',
  ...props
}) => {
  const { theme } = useTheme();

  const cardStyles: React.CSSProperties = {
    backgroundColor: theme.colors.background.default,
    border: `1px solid ${verified ? theme.colors.status.success : theme.colors.border.default}`,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    boxShadow: theme.shadows.sm,
    transition: theme.transitions.normal,
    display: 'flex',
    gap: theme.spacing.md,
    alignItems: 'flex-start',
  };

  const iconStyles: React.CSSProperties = {
    fontSize: '32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '48px',
    height: '48px',
    backgroundColor: verified
      ? theme.colors.status.success + '20'
      : theme.colors.neutral.gray100,
    borderRadius: theme.borderRadius.md,
    flexShrink: 0,
  };

  const contentStyles: React.CSSProperties = {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.xs,
    minWidth: 0,
  };

  const nameStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.base,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    margin: 0,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  };

  const metaStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
    margin: 0,
  };

  const verifiedBadgeStyles: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: theme.spacing.xs,
    padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
    backgroundColor: theme.colors.status.success + '20',
    color: theme.colors.status.success,
    borderRadius: theme.borderRadius.md,
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.xs,
    fontWeight: theme.typography.fontWeight.medium,
    width: 'fit-content',
    marginTop: theme.spacing.xs,
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  };

  const formatDocumentName = (name: string): string => {
    return name
      .split('_')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const getFileIcon = (): string => {
    if (type === 'pdf') return '📄';
    return '🖼️';
  };

  return (
    <div
      style={cardStyles}
      className={className}
      role="article"
      aria-label={`Document: ${formatDocumentName(name)}`}
      {...props}
    >
      <div style={iconStyles} aria-hidden="true">
        {getFileIcon()}
      </div>

      <div style={contentStyles}>
        <h4 style={nameStyles}>{formatDocumentName(name)}</h4>
        <p style={metaStyles}>
          <strong>Issuer:</strong> {issuer}
        </p>
        <p style={metaStyles}>
          <strong>Size:</strong> {formatFileSize(fileSize)} • <strong>Type:</strong> {type.toUpperCase()}
        </p>
        {verified && (
          <div style={verifiedBadgeStyles}>
            <span>✓</span>
            <span>Verified</span>
            {verificationDate && (
              <span style={{ fontSize: theme.typography.fontSize.xs }}>
                ({new Date(verificationDate).toLocaleDateString('en-IN')})
              </span>
            )}
          </div>
        )}
        {!verified && (
          <div
            style={{
              ...verifiedBadgeStyles,
              backgroundColor: theme.colors.status.warning + '20',
              color: theme.colors.status.warning,
            }}
          >
            <span>Pending Verification</span>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing.xs }}>
        {onView && (
          <IconButton
            icon={<span>👁️</span>}
            aria-label={`View ${formatDocumentName(name)}`}
            size="sm"
            variant="ghost"
            onClick={() => onView(docId)}
          />
        )}
        {onDelete && (
          <IconButton
            icon={<span>🗑️</span>}
            aria-label={`Delete ${formatDocumentName(name)}`}
            size="sm"
            variant="ghost"
            onClick={() => onDelete(docId)}
          />
        )}
      </div>
    </div>
  );
};

