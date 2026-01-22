import React, { HTMLAttributes } from 'react';
import { useTheme } from '../../../theme/ThemeProvider';
import { PrimaryButton } from '../Button';

export interface ServiceCardProps extends HTMLAttributes<HTMLDivElement> {
  serviceId: string;
  name: string;
  department: string;
  description?: string;
  fees: {
    amount: number;
    currency: string;
  };
  timeline: {
    estimatedDays: number;
    maxDays: number;
  };
  onApply?: (serviceId: string) => void;
  isActive?: boolean;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  serviceId,
  name,
  department,
  description,
  fees,
  timeline,
  onApply,
  isActive = true,
  className = '',
  ...props
}) => {
  const { theme } = useTheme();

  const cardStyles: React.CSSProperties = {
    backgroundColor: theme.colors.background.default,
    borderWidth: '2px',
    borderStyle: 'solid',
    borderColor: theme.colors.border.light,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing['2xl'],
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.lg,
    opacity: isActive ? 1 : 0.6,
    minHeight: '340px',
    position: 'relative',
    overflow: 'hidden',
    background: 'linear-gradient(to bottom, #FFFFFF 0%, #F8FAFC 100%)',
  };

  const headerStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.xs,
  };

  const titleStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize['2xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    margin: 0,
    lineHeight: theme.typography.lineHeight.tight,
  };

  const departmentStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
    margin: 0,
  };

  const descriptionStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.secondary,
    lineHeight: theme.typography.lineHeight.relaxed,
    margin: 0,
  };

  const infoGridStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: theme.spacing.lg,
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.primary.main + '08',
    borderRadius: theme.borderRadius.lg,
    border: `1px solid ${theme.colors.primary.main}20`,
  };

  const infoItemStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.xs,
  };

  const infoLabelStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.xs,
    color: theme.colors.text.secondary,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  };

  const infoValueStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
  };

  const formatCurrency = (amount: number, currency: string): string => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: currency,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div
      style={cardStyles}
      className={className}
      role="article"
      aria-label={`Service: ${name}`}
      onMouseEnter={(e) => {
        if (isActive) {
          e.currentTarget.style.transform = 'translateY(-12px) scale(1.02)';
          e.currentTarget.style.boxShadow = '0 16px 40px rgba(30, 64, 175, 0.2)';
          e.currentTarget.style.borderColor = theme.colors.primary.main;
        }
      }}
      onMouseLeave={(e) => {
        if (isActive) {
          e.currentTarget.style.transform = 'translateY(0) scale(1)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)';
          e.currentTarget.style.borderColor = theme.colors.border.light;
        }
      }}
      {...props}
    >
      {/* Decorative top accent */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: `linear-gradient(90deg, ${theme.colors.primary.main} 0%, ${theme.colors.secondary.main} 100%)`,
        }}
      />
      <div style={headerStyles}>
        <h3 style={titleStyles}>{name}</h3>
        <p style={departmentStyles}>{department}</p>
      </div>

      {description && <p style={descriptionStyles}>{description}</p>}

      <div style={infoGridStyles}>
        <div style={infoItemStyles}>
          <span style={infoLabelStyles}>Fee</span>
          <span style={infoValueStyles}>{formatCurrency(fees.amount, fees.currency)}</span>
        </div>
        <div style={infoItemStyles}>
          <span style={infoLabelStyles}>Timeline</span>
          <span style={infoValueStyles}>{timeline.estimatedDays} days</span>
        </div>
      </div>

      {onApply && isActive && (
        <PrimaryButton
          fullWidth
          onClick={() => onApply(serviceId)}
          aria-label={`Apply for ${name}`}
        >
          Apply Now
        </PrimaryButton>
      )}

      {!isActive && (
        <div
          style={{
            padding: theme.spacing.md,
            backgroundColor: theme.colors.neutral.gray100,
            borderRadius: theme.borderRadius.md,
            textAlign: 'center',
            fontFamily: theme.typography.fontFamily.primary,
            fontSize: theme.typography.fontSize.sm,
            color: theme.colors.text.secondary,
          }}
        >
          Service currently unavailable
        </div>
      )}
    </div>
  );
};

