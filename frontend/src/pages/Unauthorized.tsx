import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../theme/ThemeProvider';
import { Header, Footer, PrimaryButton, SecondaryButton } from '../components/GovDesignSystem';

const Unauthorized: React.FC = () => {
  const { t } = useLanguage();
  const { theme } = useTheme();

  const containerStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    backgroundColor: theme.colors.background.default,
  };

  const mainStyles: React.CSSProperties = {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.xl,
    background: `linear-gradient(135deg, ${theme.colors.primary.light}05 0%, ${theme.colors.background.default} 50%, ${theme.colors.secondary.light}05 100%)`,
  };

  const contentStyles: React.CSSProperties = {
    textAlign: 'center',
    padding: theme.spacing['3xl'],
    backgroundColor: theme.colors.background.paper,
    borderRadius: theme.borderRadius.xl,
    boxShadow: theme.shadows['2xl'],
    border: `2px solid ${theme.colors.border.light}`,
    maxWidth: '600px',
    position: 'relative',
    overflow: 'hidden',
  };

  const topBorderStyles: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: `linear-gradient(90deg, ${theme.colors.status.error} 0%, ${theme.colors.primary.main} 100%)`,
  };

  const titleStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize['5xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.status.error,
    margin: 0,
    marginBottom: theme.spacing.sm,
  };

  const subtitleStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize['2xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    margin: `${theme.spacing.md} 0`,
  };

  const messageStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.secondary,
    margin: `${theme.spacing.xl} 0`,
    lineHeight: theme.typography.lineHeight.relaxed,
  };

  return (
    <div style={containerStyles}>
      <Header />
      <main style={mainStyles}>
        <div style={contentStyles}>
          <div style={topBorderStyles} />
          <h1 style={titleStyles}>403</h1>
          <h2 style={subtitleStyles}>{t('unauthorized.title')}</h2>
          <p style={messageStyles}>
            {t('unauthorized.message')}
          </p>
          <div style={{ display: 'flex', gap: theme.spacing.md, justifyContent: 'center', flexWrap: 'wrap' }}>
            <PrimaryButton onClick={() => window.location.href = '/'}>
              {t('unauthorized.goHome')}
            </PrimaryButton>
            <SecondaryButton onClick={() => window.location.href = '/login'}>
              {t('unauthorized.goLogin')}
            </SecondaryButton>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Unauthorized;

