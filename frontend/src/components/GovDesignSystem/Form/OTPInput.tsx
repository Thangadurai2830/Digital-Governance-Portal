import React, { useRef, useState, KeyboardEvent, ChangeEvent } from 'react';
import { useTheme } from '../../../theme/ThemeProvider';

export interface OTPInputProps {
  length?: number;
  value?: string;
  onChange?: (value: string) => void;
  onComplete?: (value: string) => void;
  error?: string;
  disabled?: boolean;
  autoFocus?: boolean;
  'aria-label'?: string;
}

export const OTPInput: React.FC<OTPInputProps> = ({
  length = 6,
  value: controlledValue,
  onChange,
  onComplete,
  error,
  disabled = false,
  autoFocus = false,
  'aria-label': ariaLabel = 'OTP input',
  ...props
}) => {
  const { theme } = useTheme();
  const [internalValue, setInternalValue] = useState<string[]>(Array(length).fill(''));
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const value = controlledValue !== undefined ? controlledValue.split('') : internalValue;
  const isControlled = controlledValue !== undefined;

  const handleChange = (index: number, newValue: string) => {
    // Only allow digits
    if (newValue && !/^\d$/.test(newValue)) {
      return;
    }

    const newValues = [...value];
    newValues[index] = newValue;

    if (!isControlled) {
      setInternalValue(newValues);
    }

    const otpValue = newValues.join('');
    onChange?.(otpValue);

    // Move to next input if value entered
    if (newValue && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    // Check if complete
    if (otpValue.length === length && onComplete) {
      onComplete(otpValue);
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !value[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    } else if (e.key === 'Delete') {
      const newValues = [...value];
      newValues[index] = '';
      if (!isControlled) {
        setInternalValue(newValues);
      }
      onChange?.(newValues.join(''));
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').trim();
    const digits = pastedData.split('').filter((char) => /^\d$/.test(char)).slice(0, length);

    if (digits.length > 0) {
      const newValues = [...value];
      digits.forEach((digit, i) => {
        if (i < length) {
          newValues[i] = digit;
        }
      });

      if (!isControlled) {
        setInternalValue(newValues);
      }

      const otpValue = newValues.join('');
      onChange?.(otpValue);

      if (otpValue.length === length && onComplete) {
        onComplete(otpValue);
      }

      // Focus the next empty input or the last one
      const nextIndex = Math.min(digits.length, length - 1);
      inputRefs.current[nextIndex]?.focus();
    }
  };

  const containerStyles: React.CSSProperties = {
    display: 'flex',
    gap: theme.spacing.sm,
    justifyContent: 'center',
    alignItems: 'center',
  };

  const inputStyles: React.CSSProperties = {
    width: '48px',
    height: '56px',
    textAlign: 'center',
    fontFamily: theme.typography.fontFamily.mono,
    fontSize: theme.typography.fontSize['2xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    backgroundColor: theme.colors.background.default,
    border: `2px solid ${error ? theme.colors.status.error : theme.colors.border.default}`,
    borderRadius: theme.borderRadius.md,
    outline: 'none',
    transition: theme.transitions.fast,
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing.xs }}>
      <div style={containerStyles} role="group" aria-label={ariaLabel}>
        {Array.from({ length }).map((_, index) => (
          <input
            key={index}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={1}
            value={value[index] || ''}
            onChange={(e: ChangeEvent<HTMLInputElement>) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            disabled={disabled}
            autoFocus={autoFocus && index === 0}
            style={{
              ...inputStyles,
              ...(error
                ? {
                    borderColor: theme.colors.status.error,
                  }
                : {}),
            }}
            onFocus={(e) => {
              e.target.select();
              e.target.style.borderColor = error
                ? theme.colors.status.error
                : theme.colors.primary.main;
              e.target.style.boxShadow = `0 0 0 3px ${theme.colors.primary.light}20`;
            }}
            onBlur={(e) => {
              e.target.style.borderColor = error
                ? theme.colors.status.error
                : theme.colors.border.default;
              e.target.style.boxShadow = 'none';
            }}
            aria-label={`${ariaLabel} digit ${index + 1}`}
            aria-invalid={error ? 'true' : 'false'}
            {...props}
          />
        ))}
      </div>
      {error && (
        <span
          style={{
            fontFamily: theme.typography.fontFamily.primary,
            fontSize: theme.typography.fontSize.xs,
            color: theme.colors.status.error,
            textAlign: 'center',
          }}
          role="alert"
        >
          {error}
        </span>
      )}
    </div>
  );
};

