import React, { InputHTMLAttributes, forwardRef } from 'react';
import { useTheme } from '../../../theme/ThemeProvider';

export interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
}

export const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  (
    {
      label,
      error,
      helperText,
      fullWidth = false,
      startIcon,
      endIcon,
      className = '',
      id,
      required,
      ...props
    },
    ref
  ) => {
    const { theme } = useTheme();
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

    const containerStyles: React.CSSProperties = {
      width: fullWidth ? '100%' : 'auto',
      display: 'flex',
      flexDirection: 'column',
      gap: theme.spacing.xs,
    };

    const labelStyles: React.CSSProperties = {
      fontFamily: theme.typography.fontFamily.primary,
      fontSize: theme.typography.fontSize.sm,
      fontWeight: theme.typography.fontWeight.medium,
      color: error ? theme.colors.status.error : theme.colors.text.primary,
      display: 'block',
    };

    const inputWrapperStyles: React.CSSProperties = {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      width: '100%',
    };

    const inputStyles: React.CSSProperties = {
      width: '100%',
      padding: `${theme.spacing.md} ${endIcon ? theme.spacing['2xl'] : theme.spacing.md} ${theme.spacing.md} ${startIcon ? theme.spacing['2xl'] : theme.spacing.md}`,
      fontFamily: theme.typography.fontFamily.primary,
      fontSize: theme.typography.fontSize.base,
      lineHeight: theme.typography.lineHeight.normal,
      color: theme.colors.text.primary,
      backgroundColor: theme.colors.background.default,
      borderWidth: '1px',
      borderStyle: 'solid',
      borderColor: error ? theme.colors.status.error : theme.colors.border.default,
      borderRadius: theme.borderRadius.md,
      outline: 'none',
      transition: theme.transitions.fast,
    };

    const iconStyles: React.CSSProperties = {
      position: 'absolute',
      top: '50%',
      transform: 'translateY(-50%)',
      color: theme.colors.text.secondary,
      pointerEvents: 'none',
      display: 'flex',
      alignItems: 'center',
    };

    const startIconStyles: React.CSSProperties = {
      ...iconStyles,
      left: theme.spacing.md,
    };

    const endIconStyles: React.CSSProperties = {
      ...iconStyles,
      right: theme.spacing.md,
    };

    const helperTextStyles: React.CSSProperties = {
      fontFamily: theme.typography.fontFamily.primary,
      fontSize: theme.typography.fontSize.xs,
      color: error ? theme.colors.status.error : theme.colors.text.secondary,
      marginTop: theme.spacing.xs,
    };

    const [isFocused, setIsFocused] = React.useState(false);

    return (
      <div style={containerStyles} className={className}>
        {label && (
          <label htmlFor={inputId} style={labelStyles}>
            {label}
            {required && (
              <span style={{ color: theme.colors.status.error, marginLeft: theme.spacing.xs }}>
                *
              </span>
            )}
          </label>
        )}
        <div style={inputWrapperStyles}>
          {startIcon && <div style={startIconStyles}>{startIcon}</div>}
          <input
            ref={ref}
            id={inputId}
            required={required}
            style={{
              ...inputStyles,
              ...(isFocused && !error
                ? {
                    borderColor: theme.colors.primary.main,
                    boxShadow: `0 0 0 3px ${theme.colors.primary.light}20`,
                  }
                : {}),
              ...(error
                ? {
                    borderColor: theme.colors.status.error,
                  }
                : {}),
            }}
            onFocus={(e) => {
              setIsFocused(true);
              props.onFocus?.(e);
            }}
            onBlur={(e) => {
              setIsFocused(false);
              props.onBlur?.(e);
            }}
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={error || helperText ? `${inputId}-helper` : undefined}
            {...props}
          />
          {endIcon && <div style={endIconStyles}>{endIcon}</div>}
        </div>
        {(error || helperText) && (
          <span id={`${inputId}-helper`} style={helperTextStyles} role={error ? 'alert' : undefined}>
            {error || helperText}
          </span>
        )}
      </div>
    );
  }
);

InputField.displayName = 'InputField';

