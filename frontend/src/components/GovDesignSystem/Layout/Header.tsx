import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import { useLanguage } from '../../../context/LanguageContext';
import { useTheme } from '../../../theme/ThemeProvider';
import { SelectDropdown } from '../Form';

export interface HeaderProps {
  onLanguageChange?: (language: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onLanguageChange }) => {
  const { theme } = useTheme();
  const { user, logout, isAuthenticated } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const navigate = useNavigate();

  const languages = [
    { value: 'en', label: 'English' },
    { value: 'hi', label: 'हिंदी' },
    { value: 'mr', label: 'मराठी' },
    { value: 'ta', label: 'தமிழ்' },
  ];

  const handleLanguageChange = (newLanguage: string) => {
    setLanguage(newLanguage as 'en' | 'hi' | 'mr' | 'ta');
    onLanguageChange?.(newLanguage);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const headerStyles: React.CSSProperties = {
    backgroundColor: '#FFFFFF',
    borderBottom: `5px solid ${theme.colors.primary.main}`,
    boxShadow: '0 4px 16px rgba(30, 64, 175, 0.12), 0 2px 4px rgba(0, 0, 0, 0.06)',
    position: 'sticky',
    top: 0,
    zIndex: theme.zIndex.sticky,
    background: 'linear-gradient(to bottom, #FFFFFF 0%, #F8FAFC 100%)',
    borderTop: `3px solid ${theme.colors.accent.main}`,
  };

  const containerStyles: React.CSSProperties = {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: `${theme.spacing.md} ${theme.spacing.lg}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing.lg,
  };

  const logoStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.md,
    textDecoration: 'none',
    color: theme.colors.text.primary,
  };

  const logoTextStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.primary.main,
    margin: 0,
  };

  const navStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.lg,
    flex: 1,
    justifyContent: 'flex-end',
  };

  const userInfoStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.md,
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.primary,
    padding: `${theme.spacing.sm} ${theme.spacing.lg}`,
    backgroundColor: theme.colors.primary.main + '08',
    borderRadius: theme.borderRadius.lg,
    border: `2px solid ${theme.colors.primary.main}20`,
    fontWeight: theme.typography.fontWeight.medium,
    boxShadow: '0 2px 8px rgba(30, 64, 175, 0.08)',
  };

  const languageSelectStyles: React.CSSProperties = {
    width: '140px',
  };

  return (
    <header style={headerStyles} role="banner">
      <div style={containerStyles}>
        <Link to="/" style={logoStyles} aria-label="Digital Governance Portal Home">
          <div
            style={{
              width: '72px',
              height: '72px',
              background: `linear-gradient(135deg, ${theme.colors.primary.main} 0%, ${theme.colors.primary.dark} 100%)`,
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: theme.colors.primary.contrast,
              fontSize: '36px',
              fontWeight: theme.typography.fontWeight.bold,
              boxShadow: '0 6px 20px rgba(30, 64, 175, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
              border: '3px solid rgba(255, 255, 255, 0.3)',
              position: 'relative',
              overflow: 'hidden',
            }}
            aria-hidden="true"
          >
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '50%',
              background: `linear-gradient(135deg, ${theme.colors.accent.main} 0%, ${theme.colors.accent.dark} 100%)`,
              opacity: 0.15,
            }} />
            <span style={{ position: 'relative', zIndex: 1, filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }}>🇮🇳</span>
          </div>
          <div>
            <h1 style={{
              ...logoTextStyles,
              fontSize: theme.typography.fontSize['2xl'],
              background: `linear-gradient(135deg, ${theme.colors.primary.main} 0%, ${theme.colors.primary.dark} 100%)`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              marginBottom: '4px',
              letterSpacing: '-0.5px',
              lineHeight: '1.2',
            }}>
              {t('header.digitalGovernance')}
            </h1>
            <p
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.sm,
                color: theme.colors.primary.dark,
                margin: 0,
                fontWeight: theme.typography.fontWeight.bold,
                letterSpacing: '1px',
                textTransform: 'uppercase',
                opacity: 0.9,
              }}
            >
              {t('header.governmentOfIndia')}
            </p>
          </div>
        </Link>

        <nav style={navStyles} role="navigation" aria-label="Main navigation">
          {isAuthenticated && user && (
            <>
              <Link
                to="/dashboard"
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.base,
                  color: theme.colors.text.primary,
                  textDecoration: 'none',
                  fontWeight: theme.typography.fontWeight.semibold,
                  padding: `${theme.spacing.sm} ${theme.spacing.lg}`,
                  borderRadius: theme.borderRadius.md,
                  transition: theme.transitions.fast,
                  position: 'relative',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = theme.colors.primary.main + '15';
                  e.currentTarget.style.color = theme.colors.primary.main;
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = theme.colors.text.primary;
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                {t('header.dashboard')}
              </Link>
              <Link
                to="/applications"
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.base,
                  color: theme.colors.text.primary,
                  textDecoration: 'none',
                  fontWeight: theme.typography.fontWeight.semibold,
                  padding: `${theme.spacing.sm} ${theme.spacing.lg}`,
                  borderRadius: theme.borderRadius.md,
                  transition: theme.transitions.fast,
                  position: 'relative',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = theme.colors.primary.main + '15';
                  e.currentTarget.style.color = theme.colors.primary.main;
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = theme.colors.text.primary;
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                {t('header.applications')}
              </Link>
              <div style={userInfoStyles}>
                <span>
                  {user.profile.firstName} {user.profile.lastName}
                </span>
                <span style={{ color: theme.colors.border.default }}>|</span>
                <span style={{ textTransform: 'capitalize' }}>{user.role}</span>
              </div>
            </>
          )}

          <div style={languageSelectStyles}>
            <SelectDropdown
              options={languages}
              value={language}
              onChange={(e) => handleLanguageChange(e.target.value)}
              aria-label="Select language"
              title="Select Language"
              style={{
                padding: `${theme.spacing.sm} ${theme.spacing.md}`,
                fontSize: theme.typography.fontSize.base,
                borderWidth: '1px',
                borderStyle: 'solid',
                borderColor: theme.colors.border.default,
                borderRadius: theme.borderRadius.md,
                backgroundColor: theme.colors.background.default,
                minWidth: '140px',
                cursor: 'pointer',
                fontWeight: theme.typography.fontWeight.medium,
                transition: theme.transitions.fast,
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = theme.colors.primary.main;
                e.currentTarget.style.boxShadow = `0 0 0 3px ${theme.colors.primary.light}20`;
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = theme.colors.border.default;
                e.currentTarget.style.boxShadow = 'none';
              }}
            />
          </div>

          {isAuthenticated ? (
            <button
              onClick={handleLogout}
              aria-label="Logout"
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.base,
                color: theme.colors.status.error,
                textDecoration: 'none',
                fontWeight: theme.typography.fontWeight.semibold,
                padding: `${theme.spacing.sm} ${theme.spacing.lg}`,
                border: `2px solid ${theme.colors.status.error}`,
                borderRadius: theme.borderRadius.md,
                backgroundColor: 'transparent',
                cursor: 'pointer',
                transition: theme.transitions.fast,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = theme.colors.status.error;
                e.currentTarget.style.color = theme.colors.text.inverse;
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = `0 4px 12px ${theme.colors.status.error}30`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = theme.colors.status.error;
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.base,
                color: theme.colors.primary.main,
                textDecoration: 'none',
                fontWeight: theme.typography.fontWeight.semibold,
                padding: `${theme.spacing.sm} ${theme.spacing.lg}`,
                border: `2px solid ${theme.colors.primary.main}`,
                borderRadius: theme.borderRadius.md,
                transition: theme.transitions.fast,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = theme.colors.primary.main;
                e.currentTarget.style.color = theme.colors.text.inverse;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = theme.colors.primary.main;
              }}
            >
              {t('header.login')}
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};

