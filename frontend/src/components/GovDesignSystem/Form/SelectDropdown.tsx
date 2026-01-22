import React, { SelectHTMLAttributes, forwardRef } from 'react';
import { useTheme } from '../../../theme/ThemeProvider';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectDropdownProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
  placeholder?: string;
}

export const SelectDropdown = forwardRef<HTMLSelectElement, SelectDropdownProps>(
  (
    {
      label,
      options,
      error,
      helperText,
      fullWidth = false,
      placeholder,
      className = '',
      id,
      required,
      ...props
    },
    ref
  ) => {
    const { theme } = useTheme();
    const selectId = id || `select-${Math.random().toString(36).substr(2, 9)}`;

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

    const selectStyles: React.CSSProperties = {
      width: '100%',
      padding: `${theme.spacing.md} 3rem ${theme.spacing.md} ${theme.spacing.md}`,
      fontFamily: theme.typography.fontFamily.primary,
      fontSize: theme.typography.fontSize.base,
      lineHeight: theme.typography.lineHeight.normal,
      fontWeight: theme.typography.fontWeight.medium,
      color: theme.colors.text.primary,
      backgroundColor: '#FFFFFF',
      borderWidth: '2px',
      borderStyle: 'solid',
      borderColor: error ? theme.colors.status.error : theme.colors.border.default,
      borderRadius: theme.borderRadius.md,
      outline: 'none',
      transition: theme.transitions.fast,
      cursor: 'pointer',
      appearance: 'none',
      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 14 14'%3E%3Cpath fill='%231F2937' d='M7 10L2 5h10z'/%3E%3C/svg%3E")`,
      backgroundRepeat: 'no-repeat',
      backgroundPosition: `right 0.75rem center`,
      minHeight: '48px',
      minWidth: '0',
      boxSizing: 'border-box',
      textOverflow: 'clip',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
    };

    const helperTextStyles: React.CSSProperties = {
      fontFamily: theme.typography.fontFamily.primary,
      fontSize: theme.typography.fontSize.xs,
      color: error ? theme.colors.status.error : theme.colors.text.secondary,
      marginTop: theme.spacing.xs,
    };

    const optionStyles: React.CSSProperties = {
      color: '#1F2937',
      backgroundColor: '#FFFFFF',
      padding: `${theme.spacing.md} ${theme.spacing.lg}`,
      fontWeight: theme.typography.fontWeight.medium,
      fontSize: theme.typography.fontSize.base,
      lineHeight: theme.typography.lineHeight.relaxed,
    };

    const [isFocused, setIsFocused] = React.useState(false);

    return (
      <div style={containerStyles} className={className}>
        <style>{`
          select#${selectId} option {
            color: #1F2937 !important;
            background-color: #FFFFFF !important;
            padding: 12px 16px !important;
            font-weight: 500 !important;
            font-size: 16px !important;
            line-height: 1.6 !important;
          }
          select#${selectId} option:hover,
          select#${selectId} option:focus,
          select#${selectId} option:checked {
            background-color: #EFF6FF !important;
            color: #1E40AF !important;
          }
          select#${selectId} option:disabled {
            color: #9CA3AF !important;
            background-color: #F3F4F6 !important;
          }
        `}</style>
        {label && (
          <label htmlFor={selectId} style={labelStyles}>
            {label}
            {required && (
              <span style={{ color: theme.colors.status.error, marginLeft: theme.spacing.xs }}>
                *
              </span>
            )}
          </label>
        )}
        <select
          ref={ref}
          id={selectId}
          required={required}
          style={{
            ...selectStyles,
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
            ...props.style,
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
          aria-describedby={error || helperText ? `${selectId}-helper` : undefined}
          {...props}
        >
          {placeholder && (
            <option value="" disabled style={optionStyles}>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled} style={optionStyles}>
              {option.label}
            </option>
          ))}
        </select>
        {(error || helperText) && (
          <span id={`${selectId}-helper`} style={helperTextStyles} role={error ? 'alert' : undefined}>
            {error || helperText}
          </span>
        )}
      </div>
    );
  }
);

SelectDropdown.displayName = 'SelectDropdown';

