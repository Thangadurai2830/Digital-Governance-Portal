import React, { ButtonHTMLAttributes } from 'react';
import { useTheme } from '../../../theme/ThemeProvider';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  'aria-label': string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'secondary' | 'ghost';
}

export const IconButton: React.FC<IconButtonProps> = ({
  icon,
  'aria-label': ariaLabel,
  size = 'md',
  variant = 'ghost',
  disabled,
  className = '',
  ...props
}) => {
  const { theme } = useTheme();

  const baseStyles: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: 'none',
    borderRadius: theme.borderRadius.md,
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: theme.transitions.fast,
    outline: 'none',
    backgroundColor: 'transparent',
  };

  const sizeStyles: { [key: string]: React.CSSProperties } = {
    sm: {
      width: '32px',
      height: '32px',
      padding: theme.spacing.xs,
    },
    md: {
      width: '40px',
      height: '40px',
      padding: theme.spacing.sm,
    },
    lg: {
      width: '48px',
      height: '48px',
      padding: theme.spacing.md,
    },
  };

  const variantStyles: { [key: string]: React.CSSProperties } = {
    primary: {
      backgroundColor: disabled ? theme.colors.neutral.gray400 : theme.colors.primary.main,
      color: theme.colors.primary.contrast,
    },
    secondary: {
      backgroundColor: disabled ? theme.colors.neutral.gray200 : theme.colors.neutral.gray100,
      color: disabled ? theme.colors.neutral.gray400 : theme.colors.text.primary,
    },
    ghost: {
      backgroundColor: 'transparent',
      color: disabled ? theme.colors.neutral.gray400 : theme.colors.text.primary,
    },
  };

  const hoverStyles: { [key: string]: React.CSSProperties } = {
    primary: {
      backgroundColor: disabled ? theme.colors.neutral.gray400 : theme.colors.primary.dark,
    },
    secondary: {
      backgroundColor: disabled ? theme.colors.neutral.gray200 : theme.colors.neutral.gray200,
    },
    ghost: {
      backgroundColor: disabled ? 'transparent' : theme.colors.neutral.gray100,
    },
  };

  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <button
      type="button"
      disabled={disabled}
      className={className}
      aria-label={ariaLabel}
      style={{
        ...baseStyles,
        ...sizeStyles[size],
        ...variantStyles[variant],
        ...(isHovered && !disabled ? hoverStyles[variant] : {}),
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
      aria-disabled={disabled}
      {...props}
    >
      {icon}
    </button>
  );
};

