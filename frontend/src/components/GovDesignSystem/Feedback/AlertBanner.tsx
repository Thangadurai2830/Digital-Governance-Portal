import React, { HTMLAttributes } from 'react';
import { useTheme } from '../../../theme/ThemeProvider';
import { IconButton } from '../Button';

export type AlertType = 'success' | 'warning' | 'error' | 'info';

export interface AlertBannerProps extends HTMLAttributes<HTMLDivElement> {
  type: AlertType;
  title?: string;
  message: string;
  dismissible?: boolean;
  onDismiss?: () => void;
  icon?: React.ReactNode;
}

export const AlertBanner: React.FC<AlertBannerProps> = ({
  type,
  title,
  message,
  dismissible = false,
  onDismiss,
  icon,
  className = '',
  ...props
}) => {
  const { theme } = useTheme();

  const getTypeStyles = (): {
    backgroundColor: string;
    borderColor: string;
    textColor: string;
    iconColor: string;
  } => {
    const styles: { [key: string]: any } = {
      success: {
        backgroundColor: theme.colors.status.success + '10',
        borderColor: theme.colors.status.success,
        textColor: theme.colors.status.success,
        iconColor: theme.colors.status.success,
      },
      warning: {
        backgroundColor: theme.colors.status.warning + '10',
        borderColor: theme.colors.status.warning,
        textColor: theme.colors.status.warning,
        iconColor: theme.colors.status.warning,
      },
      error: {
        backgroundColor: theme.colors.status.error + '10',
        borderColor: theme.colors.status.error,
        textColor: theme.colors.status.error,
        iconColor: theme.colors.status.error,
      },
      info: {
        backgroundColor: theme.colors.status.info + '10',
        borderColor: theme.colors.status.info,
        textColor: theme.colors.status.info,
        iconColor: theme.colors.status.info,
      },
    };
    return styles[type] || styles.info;
  };

  const typeStyles = getTypeStyles();

  const getDefaultIcon = (): React.ReactNode => {
    const icons: { [key: string]: string } = {
      success: '✓',
      warning: '⚠',
      error: '✕',
      info: 'ℹ',
    };
    return icons[type] || icons.info;
  };

  const alertStyles: React.CSSProperties = {
    padding: theme.spacing.md,
    border: `1px solid ${typeStyles.borderColor}`,
    borderRadius: theme.borderRadius.md,
    backgroundColor: typeStyles.backgroundColor,
    display: 'flex',
    gap: theme.spacing.md,
    alignItems: 'flex-start',
  };

  const iconStyles: React.CSSProperties = {
    fontSize: '20px',
    color: typeStyles.iconColor,
    flexShrink: 0,
    marginTop: '2px',
  };

  const contentStyles: React.CSSProperties = {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.xs,
  };

  const titleStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.base,
    fontWeight: theme.typography.fontWeight.semibold,
    color: typeStyles.textColor,
    margin: 0,
  };

  const messageStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.primary,
    margin: 0,
    lineHeight: theme.typography.lineHeight.relaxed,
  };

  return (
    <div
      style={alertStyles}
      className={className}
      role="alert"
      aria-live="polite"
      aria-atomic="true"
      {...props}
    >
      <div style={iconStyles} aria-hidden="true">
        {icon || getDefaultIcon()}
      </div>
      <div style={contentStyles}>
        {title && <h4 style={titleStyles}>{title}</h4>}
        <p style={messageStyles}>{message}</p>
      </div>
      {dismissible && onDismiss && (
        <IconButton
          icon={<span>×</span>}
          aria-label="Dismiss alert"
          size="sm"
          variant="ghost"
          onClick={onDismiss}
        />
      )}
    </div>
  );
};

