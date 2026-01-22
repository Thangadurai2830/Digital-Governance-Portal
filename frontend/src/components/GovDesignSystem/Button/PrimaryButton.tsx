import React, { ButtonHTMLAttributes } from 'react';
import { useTheme } from '../../../theme/ThemeProvider';

export interface PrimaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  fullWidth?: boolean;
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({
  children,
  fullWidth = false,
  size = 'md',
  isLoading = false,
  disabled,
  className = '',
  ...props
}) => {
  const { theme } = useTheme();

  const baseStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontWeight: theme.typography.fontWeight.semibold,
    border: 'none',
    borderRadius: theme.borderRadius.md,
    cursor: disabled || isLoading ? 'not-allowed' : 'pointer',
    transition: theme.transitions.fast,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.sm,
    textDecoration: 'none',
    outline: 'none',
    position: 'relative',
    width: fullWidth ? '100%' : 'auto',
  };

  const sizeStyles: { [key: string]: React.CSSProperties } = {
    sm: {
      padding: `${theme.spacing.sm} ${theme.spacing.md}`,
      fontSize: theme.typography.fontSize.sm,
      minHeight: '32px',
    },
    md: {
      padding: `${theme.spacing.md} ${theme.spacing.lg}`,
      fontSize: theme.typography.fontSize.base,
      minHeight: '40px',
    },
    lg: {
      padding: `${theme.spacing.lg} ${theme.spacing.xl}`,
      fontSize: theme.typography.fontSize.lg,
      minHeight: '48px',
    },
  };

  const colorStyles: React.CSSProperties = {
    backgroundColor: disabled || isLoading
      ? theme.colors.neutral.gray400
      : theme.colors.primary.main,
    color: theme.colors.primary.contrast,
    boxShadow: disabled || isLoading ? 'none' : theme.shadows.sm,
  };

  const hoverStyles: React.CSSProperties = {
    backgroundColor: disabled || isLoading
      ? theme.colors.neutral.gray400
      : theme.colors.primary.dark,
    boxShadow: disabled || isLoading ? 'none' : theme.shadows.md,
    transform: disabled || isLoading ? 'none' : 'translateY(-1px)',
  };

  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <button
      type="button"
      disabled={disabled || isLoading}
      className={className}
      style={{
        ...baseStyles,
        ...sizeStyles[size],
        ...colorStyles,
        ...(isHovered && !disabled && !isLoading ? hoverStyles : {}),
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={(e) => {
        e.currentTarget.style.outline = `2px solid ${theme.colors.primary.light}`;
        e.currentTarget.style.outlineOffset = '2px';
      }}
      onBlur={(e) => {
        e.currentTarget.style.outline = 'none';
      }}
      aria-busy={isLoading}
      aria-disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && (
        <span
          style={{
            display: 'inline-block',
            width: '16px',
            height: '16px',
            border: `2px solid ${theme.colors.primary.contrast}`,
            borderTopColor: 'transparent',
            borderRadius: '50%',
            animation: 'spin 0.6s linear infinite',
          }}
          aria-hidden="true"
        />
      )}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
      {children}
    </button>
  );
};

