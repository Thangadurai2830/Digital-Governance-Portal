import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from '../../theme/ThemeProvider';

export interface CaptchaProps {
  onVerify: (verified: boolean) => void;
  onChange?: (value: string) => void;
}

export const SimpleCaptcha: React.FC<CaptchaProps> = ({ onVerify, onChange }) => {
  const { theme } = useTheme();
  const [captchaText, setCaptchaText] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState('');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const generateCaptcha = () => {
    const characters = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
  };

  const drawCaptcha = (text: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Background with gradient
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#F0F9FF');
    gradient.addColorStop(1, '#E0F2FE');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Add noise lines
    for (let i = 0; i < 5; i++) {
      ctx.strokeStyle = `rgba(30, 64, 175, ${Math.random() * 0.3})`;
      ctx.lineWidth = Math.random() * 2;
      ctx.beginPath();
      ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.stroke();
    }

    // Add noise dots
    for (let i = 0; i < 50; i++) {
      ctx.fillStyle = `rgba(30, 64, 175, ${Math.random() * 0.5})`;
      ctx.fillRect(Math.random() * canvas.width, Math.random() * canvas.height, 2, 2);
    }

    // Draw text with variations
    ctx.font = 'bold 32px Arial';
    ctx.textBaseline = 'middle';
    
    const textWidth = ctx.measureText(text).width;
    const startX = (canvas.width - textWidth) / 2 - 10;

    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      const x = startX + (i * 28) + Math.random() * 10;
      const y = canvas.height / 2 + Math.random() * 10 - 5;
      const angle = (Math.random() - 0.5) * 0.3;

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      
      // Shadow
      ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
      ctx.shadowBlur = 3;
      ctx.shadowOffsetX = 2;
      ctx.shadowOffsetY = 2;
      
      // Random colors for each character
      const colors = ['#1E40AF', '#1E3A8A', '#312E81', '#4C1D95'];
      ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
      ctx.fillText(char, 0, 0);
      
      ctx.restore();
    }
  };

  const refreshCaptcha = () => {
    const newText = generateCaptcha();
    setCaptchaText(newText);
    setInputValue('');
    setError('');
    onVerify(false);
    if (onChange) onChange('');
    
    setTimeout(() => drawCaptcha(newText), 0);
  };

  useEffect(() => {
    refreshCaptcha();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toUpperCase();
    setInputValue(value);
    if (onChange) onChange(value);
    
    if (error) setError('');
    
    if (value.length === 6) {
      if (value === captchaText) {
        setError('');
        onVerify(true);
      } else {
        setError('Invalid captcha. Please try again.');
        onVerify(false);
      }
    } else {
      onVerify(false);
    }
  };

  const containerStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.md,
  };

  const captchaBoxStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.md,
    padding: theme.spacing.md,
    backgroundColor: theme.colors.background.paper,
    borderRadius: theme.borderRadius.lg,
    border: `2px solid ${theme.colors.border.default}`,
  };

  const canvasContainerStyles: React.CSSProperties = {
    position: 'relative',
    flex: 1,
  };

  const refreshButtonStyles: React.CSSProperties = {
    padding: `${theme.spacing.sm} ${theme.spacing.md}`,
    backgroundColor: theme.colors.primary.main,
    color: theme.colors.text.inverse,
    border: 'none',
    borderRadius: theme.borderRadius.md,
    cursor: 'pointer',
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.sm,
    fontWeight: theme.typography.fontWeight.semibold,
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.xs,
    transition: theme.transitions.fast,
  };

  const inputStyles: React.CSSProperties = {
    width: '100%',
    padding: theme.spacing.md,
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.bold,
    fontFamily: theme.typography.fontFamily.mono,
    textTransform: 'uppercase',
    letterSpacing: '4px',
    border: `2px solid ${error ? theme.colors.status.error : theme.colors.border.default}`,
    borderRadius: theme.borderRadius.md,
    outline: 'none',
    transition: theme.transitions.fast,
    textAlign: 'center',
  };

  const labelStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.sm,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
  };

  const errorStyles: React.CSSProperties = {
    color: theme.colors.status.error,
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.primary,
    marginTop: theme.spacing.xs,
  };

  const successStyles: React.CSSProperties = {
    color: theme.colors.status.success,
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.primary,
    marginTop: theme.spacing.xs,
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.xs,
  };

  return (
    <div style={containerStyles}>
      <label style={labelStyles}>
        <span style={{ color: theme.colors.status.error }}>* </span>
        Enter Captcha Code
      </label>
      
      <div style={captchaBoxStyles}>
        <div style={canvasContainerStyles}>
          <canvas
            ref={canvasRef}
            width={200}
            height={60}
            style={{
              borderRadius: theme.borderRadius.md,
              border: `1px solid ${theme.colors.border.light}`,
            }}
          />
        </div>
        
        <button
          type="button"
          onClick={refreshCaptcha}
          style={refreshButtonStyles}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = theme.colors.primary.dark;
            e.currentTarget.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = theme.colors.primary.main;
            e.currentTarget.style.transform = 'scale(1)';
          }}
          title="Refresh Captcha"
        >
          <span style={{ fontSize: '18px' }}>🔄</span>
          Refresh
        </button>
      </div>

      <input
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        maxLength={6}
        placeholder="Enter code"
        style={inputStyles}
        onFocus={(e) => {
          e.currentTarget.style.borderColor = theme.colors.primary.main;
          e.currentTarget.style.boxShadow = `0 0 0 3px ${theme.colors.primary.light}20`;
        }}
        onBlur={(e) => {
          e.currentTarget.style.borderColor = error ? theme.colors.status.error : theme.colors.border.default;
          e.currentTarget.style.boxShadow = 'none';
        }}
      />

      {error && <div style={errorStyles}>❌ {error}</div>}
      {!error && inputValue.length === 6 && inputValue === captchaText && (
        <div style={successStyles}>
          <span>✅</span>
          Captcha verified successfully!
        </div>
      )}

      <p
        style={{
          fontFamily: theme.typography.fontFamily.primary,
          fontSize: theme.typography.fontSize.xs,
          color: theme.colors.text.secondary,
          marginTop: theme.spacing.xs,
        }}
      >
        💡 Enter the 6-character code shown above. Click refresh if you can't read it.
      </p>
    </div>
  );
};

