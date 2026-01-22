import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../theme/ThemeProvider';
import {
  Header,
  Footer,
  SecondaryButton,
  ApplicationCard,
  NotificationBell,
  AlertBanner,
} from '../components/GovDesignSystem';
import { useApplications } from '../hooks/useApplications';
import type { Notification } from '../components/GovDesignSystem/Feedback/NotificationBell';
import { ScrollToTop } from '../components/ScrollToTop';

const Dashboard: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { data: applicationsData, isLoading: loading } = useApplications();
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const applications = applicationsData?.applications || [];

  useEffect(() => {
    // Fetch notifications from API - will be implemented when notification API is ready
    // For now, notifications will be empty until API is connected
    setNotifications([]);
  }, []);

  const calculateProfileCompleteness = (): number => {
    if (!user) return 0;
    let completed = 0;
    const total = 6;

    if (user.profile.firstName) completed++;
    if (user.profile.lastName) completed++;
    if (user.profile.phone) completed++;
    if (user.profile.address.street) completed++;
    if (user.email) completed++;
    if (user.citizenId) completed++;

    return Math.round((completed / total) * 100);
  };

  const profileCompleteness = calculateProfileCompleteness();

  const containerStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
  };

  const mainStyles: React.CSSProperties = {
    flex: 1,
    padding: theme.spacing.xl,
    maxWidth: '1280px',
    margin: '0 auto',
    width: '100%',
  };

  const welcomeSectionStyles: React.CSSProperties = {
    marginBottom: theme.spacing['2xl'],
    padding: `${theme.spacing['3xl']} ${theme.spacing.xl}`,
    background: `linear-gradient(135deg, ${theme.colors.primary.main} 0%, ${theme.colors.primary.dark} 100%)`,
    borderRadius: theme.borderRadius['2xl'],
    boxShadow: '0 12px 32px rgba(30, 64, 175, 0.25), 0 4px 12px rgba(0, 0, 0, 0.1)',
    color: theme.colors.text.inverse,
    position: 'relative',
    overflow: 'hidden',
  };

  const welcomeTitleStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize['4xl'],
    fontWeight: theme.typography.fontWeight.extrabold,
    color: theme.colors.text.inverse,
    marginBottom: theme.spacing.md,
    textShadow: '0 4px 12px rgba(0, 0, 0, 0.2), 0 2px 4px rgba(0, 0, 0, 0.1)',
    letterSpacing: '-0.5px',
    lineHeight: '1.1',
  };

  const quickActionsStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.xl,
  };

  const actionCardStyles: React.CSSProperties = {
    padding: theme.spacing['2xl'],
    backgroundColor: theme.colors.background.default,
    borderRadius: theme.borderRadius['2xl'],
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08), 0 2px 8px rgba(0, 0, 0, 0.04)',
    border: `2px solid ${theme.colors.border.light}`,
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    position: 'relative',
    overflow: 'hidden',
    background: 'linear-gradient(to bottom, #FFFFFF 0%, #F9FAFB 100%)',
  };

  const sectionStyles: React.CSSProperties = {
    marginBottom: theme.spacing.xl,
  };

  const sectionTitleStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize['2xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xl,
    position: 'relative',
    paddingBottom: theme.spacing.md,
    borderBottom: `3px solid ${theme.colors.primary.main}`,
    display: 'inline-block',
  };

  const profileMeterStyles: React.CSSProperties = {
    padding: theme.spacing['2xl'],
    backgroundColor: theme.colors.background.default,
    borderRadius: theme.borderRadius['2xl'],
    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.08), 0 2px 8px rgba(0, 0, 0, 0.04)',
    marginBottom: theme.spacing.xl,
    border: `2px solid ${theme.colors.border.light}`,
    background: 'linear-gradient(to bottom, #FFFFFF 0%, #F9FAFB 100%)',
  };

  const meterBarStyles: React.CSSProperties = {
    width: '100%',
    height: '24px',
    backgroundColor: theme.colors.neutral.gray200,
    borderRadius: theme.borderRadius.full,
    overflow: 'hidden',
    marginTop: theme.spacing.md,
  };

  const meterFillStyles: React.CSSProperties = {
    height: '100%',
    backgroundColor: profileCompleteness === 100 
      ? theme.colors.status.success 
      : theme.colors.primary.main,
    transition: theme.transitions.normal,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: theme.colors.text.inverse,
    fontSize: theme.typography.fontSize.xs,
    fontWeight: theme.typography.fontWeight.semibold,
  };

  return (
    <div style={containerStyles}>
      <Header />
      <main style={mainStyles}>
        {/* Welcome Section */}
        <div style={welcomeSectionStyles}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: theme.spacing.md }}>
            <div>
              <h1 style={welcomeTitleStyles}>
                {t('dashboard.welcome').replace('{name}', `${user?.profile.firstName || ''} ${user?.profile.lastName || ''}`.trim())}
              </h1>
              <p
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.lg,
                  color: 'rgba(255, 255, 255, 0.95)',
                  fontWeight: theme.typography.fontWeight.medium,
                  textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                  lineHeight: '1.6',
                }}
              >
                {t('dashboard.recentApplications')}
              </p>
            </div>
            <NotificationBell
              notifications={notifications}
              onNotificationClick={(notification) => {
                if (notification.actionUrl) {
                  navigate(notification.actionUrl);
                }
              }}
              onMarkAllRead={() => {
                setNotifications(notifications.map(n => ({ ...n, read: true })));
              }}
              onClearAll={() => setNotifications([])}
            />
          </div>
        </div>

        {/* Profile Completeness */}
        {profileCompleteness < 100 && (
          <div style={profileMeterStyles}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.base,
                  fontWeight: theme.typography.fontWeight.semibold,
                  color: theme.colors.text.primary,
                }}
              >
                {t('dashboard.profileCompleteness')}
              </span>
              <span
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.base,
                  fontWeight: theme.typography.fontWeight.bold,
                  color: theme.colors.primary.main,
                }}
              >
                {profileCompleteness}%
              </span>
            </div>
            <div style={meterBarStyles}>
              <div style={{ ...meterFillStyles, width: `${profileCompleteness}%` }}>
                {profileCompleteness}%
              </div>
            </div>
            <SecondaryButton
              size="sm"
              onClick={() => navigate('/profile')}
              style={{ marginTop: theme.spacing.md }}
            >
              {t('dashboard.completeProfile')}
            </SecondaryButton>
          </div>
        )}

        {/* Quick Actions */}
        <div style={sectionStyles}>
          <h2 style={sectionTitleStyles}>{t('dashboard.quickActions')}</h2>
          <div style={quickActionsStyles}>
            <div
              style={actionCardStyles}
              onClick={() => navigate('/services')}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                e.currentTarget.style.boxShadow = '0 16px 40px rgba(30, 64, 175, 0.25), 0 4px 12px rgba(0, 0, 0, 0.1)';
                e.currentTarget.style.borderColor = theme.colors.primary.main;
                e.currentTarget.style.borderWidth = '3px';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.08), 0 2px 8px rgba(0, 0, 0, 0.04)';
                e.currentTarget.style.borderColor = theme.colors.border.light;
                e.currentTarget.style.borderWidth = '2px';
              }}
            >
              <div style={{
                fontSize: '56px',
                marginBottom: theme.spacing.md,
                filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
              }}>
                📝
              </div>
              <h3
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.xl,
                  fontWeight: theme.typography.fontWeight.bold,
                  color: theme.colors.text.primary,
                  marginBottom: theme.spacing.sm,
                }}
              >
                {t('dashboard.applyService')}
              </h3>
              <p
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.base,
                  color: theme.colors.text.secondary,
                  lineHeight: theme.typography.lineHeight.relaxed,
                }}
              >
                Apply for government services online
              </p>
            </div>

            <div
              style={actionCardStyles}
              onClick={() => navigate('/applications')}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                e.currentTarget.style.boxShadow = '0 16px 40px rgba(5, 150, 105, 0.25), 0 4px 12px rgba(0, 0, 0, 0.1)';
                e.currentTarget.style.borderColor = theme.colors.secondary.main;
                e.currentTarget.style.borderWidth = '3px';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.08), 0 2px 8px rgba(0, 0, 0, 0.04)';
                e.currentTarget.style.borderColor = theme.colors.border.light;
                e.currentTarget.style.borderWidth = '2px';
              }}
            >
              <div style={{
                fontSize: '56px',
                marginBottom: theme.spacing.md,
                filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
              }}>
                📊
              </div>
              <h3
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.xl,
                  fontWeight: theme.typography.fontWeight.bold,
                  color: theme.colors.text.primary,
                  marginBottom: theme.spacing.sm,
                }}
              >
                {t('dashboard.trackApplication')}
              </h3>
              <p
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.base,
                  color: theme.colors.text.secondary,
                  lineHeight: theme.typography.lineHeight.relaxed,
                }}
              >
                Track your application status in real-time
              </p>
            </div>

            <div
              style={actionCardStyles}
              onClick={() => navigate('/documents')}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                e.currentTarget.style.boxShadow = '0 16px 40px rgba(245, 158, 11, 0.25), 0 4px 12px rgba(0, 0, 0, 0.1)';
                e.currentTarget.style.borderColor = theme.colors.accent.main;
                e.currentTarget.style.borderWidth = '3px';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.08), 0 2px 8px rgba(0, 0, 0, 0.04)';
                e.currentTarget.style.borderColor = theme.colors.border.light;
                e.currentTarget.style.borderWidth = '2px';
              }}
            >
              <div style={{
                fontSize: '56px',
                marginBottom: theme.spacing.md,
                filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
              }}>
                📄
              </div>
              <h3
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.xl,
                  fontWeight: theme.typography.fontWeight.bold,
                  color: theme.colors.text.primary,
                  marginBottom: theme.spacing.sm,
                }}
              >
                {t('dashboard.viewDocuments')}
              </h3>
              <p
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.base,
                  color: theme.colors.text.secondary,
                  lineHeight: theme.typography.lineHeight.relaxed,
                }}
              >
                Manage your verified documents
              </p>
            </div>
          </div>
        </div>

        {/* Recent Applications */}
        <div style={sectionStyles}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: theme.spacing.md }}>
            <h2 style={sectionTitleStyles}>{t('dashboard.recentApplications')}</h2>
            <SecondaryButton size="sm" onClick={() => navigate('/applications')}>
              {t('dashboard.viewAll')}
            </SecondaryButton>
          </div>
          {loading ? (
            <div style={{ textAlign: 'center', padding: theme.spacing.xl }}>
              <p style={{ color: theme.colors.text.secondary }}>{t('services.loading')}</p>
            </div>
          ) : applications.length === 0 ? (
            <AlertBanner
              type="info"
              message={t('dashboard.noApplications')}
            />
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing.md }}>
              {applications.slice(0, 5).map((app: any) => (
                <ApplicationCard
                  key={app._id}
                  applicationId={app.applicationId}
                  serviceName={typeof app.serviceId === 'object' ? app.serviceId.name : 'Service'}
                  status={app.status}
                  submittedAt={app.submittedAt}
                  onView={(id) => navigate(`/applications/${id}`)}
                  onTrack={(id) => navigate(`/applications/${id}/track`)}
                />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Dashboard;
