import React, { HTMLAttributes } from 'react';
import { useTheme } from '../../../theme/ThemeProvider';
import { SecondaryButton } from '../Button';

export type ApplicationStatus = 'draft' | 'submitted' | 'in-review' | 'approved' | 'rejected';

export interface ApplicationCardProps extends HTMLAttributes<HTMLDivElement> {
  applicationId: string;
  serviceName: string;
  status: ApplicationStatus;
  submittedAt?: string;
  onView?: (applicationId: string) => void;
  onTrack?: (applicationId: string) => void;
}

export const ApplicationCard: React.FC<ApplicationCardProps> = ({
  applicationId,
  serviceName,
  status,
  submittedAt,
  onView,
  onTrack,
  className = '',
  ...props
}) => {
  const { theme } = useTheme();

  const getStatusColor = (status: ApplicationStatus): string => {
    const statusColors: { [key: string]: string } = {
      draft: theme.colors.neutral.gray500,
      submitted: theme.colors.status.info,
      'in-review': theme.colors.status.warning,
      approved: theme.colors.status.success,
      rejected: theme.colors.status.error,
    };
    return statusColors[status] || theme.colors.neutral.gray500;
  };

  const getStatusLabel = (status: ApplicationStatus): string => {
    const labels: { [key: string]: string } = {
      draft: 'Draft',
      submitted: 'Submitted',
      'in-review': 'In Review',
      approved: 'Approved',
      rejected: 'Rejected',
    };
    return labels[status] || status;
  };

  const cardStyles: React.CSSProperties = {
    backgroundColor: theme.colors.background.default,
    border: `2px solid ${theme.colors.border.light}`,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.xl,
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.lg,
    position: 'relative',
    overflow: 'hidden',
  };

  const headerStyles: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: theme.spacing.md,
  };

  const titleStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    margin: 0,
    flex: 1,
    lineHeight: theme.typography.lineHeight.tight,
  };

  const statusBadgeStyles: React.CSSProperties = {
    padding: `${theme.spacing.sm} ${theme.spacing.lg}`,
    borderRadius: theme.borderRadius.full,
    backgroundColor: getStatusColor(status) + '15',
    color: getStatusColor(status),
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.xs,
    fontWeight: theme.typography.fontWeight.semibold,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    whiteSpace: 'nowrap',
    border: `1px solid ${getStatusColor(status)}40`,
    boxShadow: `0 2px 4px ${getStatusColor(status)}20`,
  };

  const idStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.mono,
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
    margin: 0,
  };

  const dateStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
    margin: 0,
  };

  const actionsStyles: React.CSSProperties = {
    display: 'flex',
    gap: theme.spacing.sm,
    marginTop: theme.spacing.xs,
  };

  const formatDate = (dateString?: string): string => {
    if (!dateString) return 'Not submitted';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div
      style={cardStyles}
      className={className}
      role="article"
      aria-label={`Application ${applicationId}`}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.12)';
        e.currentTarget.style.borderColor = theme.colors.primary.main;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.06)';
        e.currentTarget.style.borderColor = theme.colors.border.light;
      }}
      {...props}
    >
      {/* Status indicator bar */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          backgroundColor: getStatusColor(status),
        }}
      />
      <div style={headerStyles}>
        <div style={{ flex: 1 }}>
          <h3 style={titleStyles}>{serviceName}</h3>
          <p style={idStyles}>ID: {applicationId}</p>
        </div>
        <span style={statusBadgeStyles} aria-label={`Status: ${getStatusLabel(status)}`}>
          {getStatusLabel(status)}
        </span>
      </div>

      {submittedAt && (
        <p style={dateStyles}>
          <strong>Submitted:</strong> {formatDate(submittedAt)}
        </p>
      )}

      <div style={actionsStyles}>
        {onView && (
          <SecondaryButton size="sm" onClick={() => onView(applicationId)}>
            View Details
          </SecondaryButton>
        )}
        {onTrack && status !== 'draft' && (
          <SecondaryButton size="sm" onClick={() => onTrack(applicationId)}>
            Track Status
          </SecondaryButton>
        )}
      </div>
    </div>
  );
};

