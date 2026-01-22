import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTheme } from '../theme/ThemeProvider';
import { useLanguage } from '../context/LanguageContext';
import { Header, Footer, StatusTracker, AlertBanner, PrimaryButton } from '../components/GovDesignSystem';
import { useApplication, useApplicationStatus } from '../hooks/useApplications';
import { ScrollToTop } from '../components/ScrollToTop';
import { useSLAStatus } from '../hooks/useWorkflow';
import type { StatusStep } from '../components/GovDesignSystem/Feedback/StatusTracker';

const ApplicationTracking: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isLoading: appLoading, error: appError } = useApplication(id || '');
  const { data: statusData, isLoading: statusLoading, error: statusError } = useApplicationStatus(id || '');
  const { data: slaData, isLoading: slaLoading } = useSLAStatus(id || '');

  const loading = appLoading || statusLoading || slaLoading;
  const error = appError || statusError;
  const status = statusData;
  const slaStatus = slaData?.sla;

  const getStatusSteps = (): StatusStep[] => {
    if (!status) return [];

    const steps: StatusStep[] = [];
    const statusObj = status as any;
    const workflowHistory = statusObj.workflowHistory || [];

    // Add submitted step
    steps.push({
      name: 'Application Submitted',
      status: statusObj.status === 'submitted' || statusObj.status === 'in-review' || statusObj.status === 'approved' ? 'completed' : 'pending',
      date: statusObj.submittedAt,
      description: 'Your application has been received',
    });

    // Add workflow steps
    workflowHistory.forEach((step: any, index: number) => {
      let stepStatus: 'completed' | 'current' | 'pending' = 'pending';
      
      if (step.status === 'completed') {
        stepStatus = 'completed';
      } else if (step.status === 'in-progress') {
        stepStatus = 'current';
      }

      steps.push({
        name: step.stepName,
        status: stepStatus,
        date: step.completedAt || step.startedAt,
        description: step.comments || `${step.department} is reviewing your application`,
      });
    });

    // Add final status
    if (statusObj.status === 'approved') {
      steps.push({
        name: 'Application Approved',
        status: 'completed',
        date: statusObj.approvedAt,
        description: 'Your application has been approved!',
      });
    } else if (statusObj.status === 'rejected') {
      steps.push({
        name: 'Application Rejected',
        status: 'completed',
        date: statusObj.rejectedAt,
        description: statusObj.rejectionReason || 'Application was rejected',
      });
    }

    return steps;
  };

  const formatDate = (dateString?: string): string => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getEstimatedCompletion = (): string => {
    if (!slaStatus) return 'Calculating...';
    
    const { daysRemaining } = slaStatus;
    
    if (daysRemaining <= 0) {
      return 'Due for completion';
    }
    
    const completionDate = new Date();
    completionDate.setDate(completionDate.getDate() + daysRemaining);
    
    return `Estimated completion: ${completionDate.toLocaleDateString('en-IN', {
      month: 'short',
      day: 'numeric',
    })} (${daysRemaining} days remaining)`;
  };

  const containerStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
  };

  const mainStyles: React.CSSProperties = {
    flex: 1,
    padding: theme.spacing.xl,
    maxWidth: '1200px',
    margin: '0 auto',
    width: '100%',
  };

  const headerStyles: React.CSSProperties = {
    marginBottom: theme.spacing.xl,
    padding: theme.spacing.xl,
    backgroundColor: theme.colors.background.paper,
    borderRadius: theme.borderRadius.lg,
    boxShadow: theme.shadows.sm,
  };

  const statusBadgeStyles = (status: string): React.CSSProperties => {
    const colors: { [key: string]: string } = {
      draft: theme.colors.neutral.gray500,
      submitted: theme.colors.status.info,
      'in-review': theme.colors.status.warning,
      approved: theme.colors.status.success,
      rejected: theme.colors.status.error,
    };

    return {
      padding: `${theme.spacing.sm} ${theme.spacing.lg}`,
      borderRadius: theme.borderRadius.full,
      backgroundColor: (colors[status] || theme.colors.neutral.gray500) + '20',
      color: colors[status] || theme.colors.neutral.gray500,
      fontFamily: theme.typography.fontFamily.primary,
      fontSize: theme.typography.fontSize.sm,
      fontWeight: theme.typography.fontWeight.semibold,
      textTransform: 'uppercase',
      display: 'inline-block',
    };
  };

  const infoCardStyles: React.CSSProperties = {
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.background.default,
    borderRadius: theme.borderRadius.lg,
    boxShadow: theme.shadows.sm,
    border: `1px solid ${theme.colors.border.default}`,
    marginBottom: theme.spacing.lg,
  };

  if (loading) {
    return (
      <div style={containerStyles}>
        <Header />
        <main style={mainStyles}>
          <div style={{ textAlign: 'center', padding: theme.spacing['3xl'] }}>
            <p style={{ color: theme.colors.text.secondary }}>{t('services.loading')}</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !status) {
    const errorMessage = error instanceof Error ? error.message : typeof error === 'string' ? error : 'Application not found';
    return (
      <div style={containerStyles}>
        <Header />
        <main style={mainStyles}>
          <AlertBanner type="error" message={errorMessage} />
          <PrimaryButton onClick={() => navigate('/applications')} style={{ marginTop: theme.spacing.lg }}>
            Back to Applications
          </PrimaryButton>
        </main>
        <Footer />
      </div>
    );
  }

  const steps = getStatusSteps();
  const currentStep = (status as any)?.workflowHistory?.find((s: any) => s.status === 'in-progress');

  return (
    <div style={containerStyles}>
      <Header />
      <main style={mainStyles}>
        {/* Header */}
        <div style={headerStyles}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: theme.spacing.md }}>
            <div>
              <h1
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize['2xl'],
                  fontWeight: theme.typography.fontWeight.bold,
                  color: theme.colors.text.primary,
                  marginBottom: theme.spacing.sm,
                }}
              >
                {t('tracking.title')}
              </h1>
              <p
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.base,
                  color: theme.colors.text.secondary,
                  marginBottom: theme.spacing.md,
                }}
              >
                {t('tracking.applicationId')}: <strong>{(status as any).applicationId}</strong>
              </p>
              <span style={statusBadgeStyles((status as any).status)}>{(status as any).status}</span>
            </div>
            <PrimaryButton onClick={() => navigate(`/applications/${id}`)}>
              View Details
            </PrimaryButton>
          </div>
        </div>

        {/* SLA Information */}
        {slaStatus && (
          <div style={infoCardStyles}>
            <h3
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.lg,
                fontWeight: theme.typography.fontWeight.semibold,
                marginBottom: theme.spacing.md,
                color: theme.colors.text.primary,
              }}
            >
              Processing Timeline
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: theme.spacing.md }}>
              <div>
                <p
                  style={{
                    fontFamily: theme.typography.fontFamily.primary,
                    fontSize: theme.typography.fontSize.sm,
                    color: theme.colors.text.secondary,
                    margin: 0,
                  }}
                >
                  Days Elapsed
                </p>
                <p
                  style={{
                    fontFamily: theme.typography.fontFamily.primary,
                    fontSize: theme.typography.fontSize['2xl'],
                    fontWeight: theme.typography.fontWeight.bold,
                    color: theme.colors.primary.main,
                    margin: 0,
                  }}
                >
                  {slaStatus.daysElapsed} / {slaStatus.estimatedDays}
                </p>
              </div>
              <div>
                <p
                  style={{
                    fontFamily: theme.typography.fontFamily.primary,
                    fontSize: theme.typography.fontSize.sm,
                    color: theme.colors.text.secondary,
                    margin: 0,
                  }}
                >
                  Days Remaining
                </p>
                <p
                  style={{
                    fontFamily: theme.typography.fontFamily.primary,
                    fontSize: theme.typography.fontSize['2xl'],
                    fontWeight: theme.typography.fontWeight.bold,
                    color: slaStatus.daysRemaining <= 3 ? theme.colors.status.warning : theme.colors.status.success,
                    margin: 0,
                  }}
                >
                  {slaStatus.daysRemaining}
                </p>
              </div>
              <div>
                <p
                  style={{
                    fontFamily: theme.typography.fontFamily.primary,
                    fontSize: theme.typography.fontSize.sm,
                    color: theme.colors.text.secondary,
                    margin: 0,
                  }}
                >
                  Status
                </p>
                <p
                  style={{
                    fontFamily: theme.typography.fontFamily.primary,
                    fontSize: theme.typography.fontSize.base,
                    fontWeight: theme.typography.fontWeight.semibold,
                    color: slaStatus.isOnTrack ? theme.colors.status.success : theme.colors.status.warning,
                    margin: 0,
                  }}
                >
                  {slaStatus.isOnTrack ? 'On Track' : 'Delayed'}
                </p>
              </div>
            </div>
            <p
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.sm,
                color: theme.colors.text.secondary,
                marginTop: theme.spacing.md,
              }}
            >
              {getEstimatedCompletion()}
            </p>
            {slaStatus.isEscalated && (
              <AlertBanner
                type="warning"
                message="This application has been escalated due to processing delay. We're working to expedite the review."
                style={{ marginTop: theme.spacing.md }}
              />
            )}
          </div>
        )}

        {/* Current Step */}
        {currentStep && (status as any).workflowHistory && (
          <div style={infoCardStyles}>
            <h3
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.lg,
                fontWeight: theme.typography.fontWeight.semibold,
                marginBottom: theme.spacing.md,
                color: theme.colors.text.primary,
              }}
            >
              Current Step
            </h3>
            <div
              style={{
                padding: theme.spacing.md,
                backgroundColor: theme.colors.primary.light + '10',
                borderRadius: theme.borderRadius.md,
                border: `1px solid ${theme.colors.primary.main}20`,
              }}
            >
              <p
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.base,
                  fontWeight: theme.typography.fontWeight.semibold,
                  color: theme.colors.text.primary,
                  marginBottom: theme.spacing.xs,
                }}
              >
                {currentStep.stepName}
              </p>
              <p
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.sm,
                  color: theme.colors.text.secondary,
                  margin: 0,
                }}
              >
                Department: {currentStep.department}
              </p>
              {currentStep.startedAt && (
                <p
                  style={{
                    fontFamily: theme.typography.fontFamily.primary,
                    fontSize: theme.typography.fontSize.xs,
                    color: theme.colors.text.secondary,
                    margin: `${theme.spacing.xs} 0 0 0`,
                  }}
                >
                  Started: {formatDate(currentStep.startedAt)}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Status Timeline */}
        <div style={infoCardStyles}>
          <h3
            style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.lg,
              fontWeight: theme.typography.fontWeight.semibold,
              marginBottom: theme.spacing.lg,
              color: theme.colors.text.primary,
            }}
          >
            Application Timeline
          </h3>
          <StatusTracker steps={steps} orientation="vertical" />
        </div>

        {/* Payment Status */}
        {(status as any).paymentStatus && (
          <div style={infoCardStyles}>
            <h3
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.lg,
                fontWeight: theme.typography.fontWeight.semibold,
                marginBottom: theme.spacing.md,
                color: theme.colors.text.primary,
              }}
            >
              Payment Status
            </h3>
            <span style={statusBadgeStyles((status as any).paymentStatus)}>{(status as any).paymentStatus}</span>
          </div>
        )}
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default ApplicationTracking;

