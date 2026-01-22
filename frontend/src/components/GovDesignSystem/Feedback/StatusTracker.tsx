import React, { HTMLAttributes } from 'react';
import { useTheme } from '../../../theme/ThemeProvider';

export interface StatusStep {
  name: string;
  status: 'completed' | 'current' | 'pending';
  date?: string;
  description?: string;
}

export interface StatusTrackerProps extends HTMLAttributes<HTMLDivElement> {
  steps: StatusStep[];
  orientation?: 'horizontal' | 'vertical';
}

export const StatusTracker: React.FC<StatusTrackerProps> = ({
  steps,
  orientation = 'vertical',
  className = '',
  ...props
}) => {
  const { theme } = useTheme();

  const containerStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: orientation === 'vertical' ? 'column' : 'row',
    gap: theme.spacing.md,
    width: '100%',
  };

  const getStepColor = (status: StatusStep['status']): string => {
    switch (status) {
      case 'completed':
        return theme.colors.status.success;
      case 'current':
        return theme.colors.primary.main;
      case 'pending':
        return theme.colors.neutral.gray300;
      default:
        return theme.colors.neutral.gray300;
    }
  };

  const stepContainerStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: orientation === 'vertical' ? 'row' : 'column',
    gap: theme.spacing.md,
    alignItems: orientation === 'vertical' ? 'flex-start' : 'center',
    flex: orientation === 'horizontal' ? 1 : undefined,
  };

  const lineStyles: React.CSSProperties = {
    ...(orientation === 'vertical'
      ? {
          width: '2px',
          minHeight: theme.spacing.lg,
          marginLeft: '11px',
        }
      : {
          height: '2px',
          minWidth: theme.spacing.lg,
          marginTop: '11px',
        }),
    backgroundColor: theme.colors.neutral.gray200,
  };

  const circleStyles = (status: StatusStep['status']): React.CSSProperties => ({
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    backgroundColor: getStepColor(status),
    border: `3px solid ${theme.colors.background.default}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    position: 'relative',
    zIndex: 1,
  });

  const contentStyles: React.CSSProperties = {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.xs,
  };

  const nameStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.base,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    margin: 0,
  };

  const descriptionStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
    margin: 0,
  };

  const dateStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.xs,
    color: theme.colors.text.secondary,
    margin: 0,
  };

  const formatDate = (dateString?: string): string => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div style={containerStyles} className={className} role="progressbar" {...props}>
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        const isCompleted = step.status === 'completed';
        const isCurrent = step.status === 'current';

        return (
          <React.Fragment key={index}>
            <div style={stepContainerStyles}>
              <div style={circleStyles(step.status)} aria-label={`Step ${index + 1}: ${step.name}`}>
                {isCompleted && (
                  <span
                    style={{
                      color: theme.colors.text.inverse,
                      fontSize: '12px',
                      fontWeight: theme.typography.fontWeight.bold,
                    }}
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                )}
                {isCurrent && (
                  <div
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      backgroundColor: theme.colors.text.inverse,
                    }}
                    aria-hidden="true"
                  />
                )}
              </div>
              <div style={contentStyles}>
                <h4 style={nameStyles}>{step.name}</h4>
                {step.description && <p style={descriptionStyles}>{step.description}</p>}
                {step.date && <p style={dateStyles}>{formatDate(step.date)}</p>}
              </div>
            </div>
            {!isLast && (
              <div
                style={{
                  ...lineStyles,
                  backgroundColor:
                    isCompleted || (isCurrent && steps[index + 1]?.status === 'completed')
                      ? getStepColor('completed')
                      : theme.colors.neutral.gray200,
                }}
                aria-hidden="true"
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

