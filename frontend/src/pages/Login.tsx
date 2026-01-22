import React, { useState, FormEvent } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../theme/ThemeProvider';
import { Header, Footer, PrimaryButton, InputField } from '../components/GovDesignSystem';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const { t } = useLanguage();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as any)?.from?.pathname;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const userData = await login({ email, password });
      
      // Role-based redirection
      if (from) {
        // If there's a previous location, redirect there
        navigate(from, { replace: true });
      } else {
        // Otherwise, redirect based on user role
        if (userData.data.user.role === 'admin' || userData.data.user.role === 'department_officer') {
          // Admin and officers go to admin dashboard
          navigate('/admin', { replace: true });
        } else {
          // Regular citizens go to user dashboard
          navigate('/dashboard', { replace: true });
        }
      }
    } catch (err: any) {
      setError(
        err.response?.data?.error?.message ||
        err.message ||
        t('login.error')
      );
    } finally {
      setLoading(false);
    }
  };

  const containerStyles: React.CSSProperties = {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: theme.colors.background.default,
  };

  const mainStyles: React.CSSProperties = {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.xl,
    background: `linear-gradient(135deg, ${theme.colors.primary.light}05 0%, ${theme.colors.background.default} 50%, ${theme.colors.secondary.light}05 100%)`,
  };

  const cardStyles: React.CSSProperties = {
    backgroundColor: theme.colors.background.paper,
    borderRadius: theme.borderRadius['2xl'],
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15), 0 8px 24px rgba(0, 0, 0, 0.08)',
    padding: theme.spacing['3xl'],
    width: '100%',
    maxWidth: '500px',
    border: `2px solid ${theme.colors.border.light}`,
    position: 'relative',
    overflow: 'hidden',
    background: 'linear-gradient(to bottom, #FFFFFF 0%, #F9FAFB 100%)',
  };

  // Decorative top border
  const topBorderStyles: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: `linear-gradient(90deg, ${theme.colors.primary.main} 0%, ${theme.colors.secondary.main} 100%)`,
  };

  const logoContainerStyles: React.CSSProperties = {
    textAlign: 'center',
    marginBottom: theme.spacing['2xl'],
  };

  const logoStyles: React.CSSProperties = {
    width: '100px',
    height: '100px',
    background: `linear-gradient(135deg, ${theme.colors.primary.main} 0%, ${theme.colors.primary.dark} 100%)`,
    borderRadius: theme.borderRadius['2xl'],
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '50px',
    margin: '0 auto',
    marginBottom: theme.spacing.lg,
    boxShadow: '0 12px 32px rgba(30, 64, 175, 0.25), 0 4px 12px rgba(0, 0, 0, 0.1)',
    position: 'relative',
    overflow: 'hidden',
  };

  const titleStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize['3xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.sm,
    textAlign: 'center',
  };

  const subtitleStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.secondary,
    textAlign: 'center',
    marginBottom: theme.spacing['2xl'],
  };

  const errorStyles: React.CSSProperties = {
    backgroundColor: theme.colors.status.error + '15',
    color: theme.colors.status.error,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.lg,
    fontSize: theme.typography.fontSize.sm,
    border: `1px solid ${theme.colors.status.error}30`,
    fontFamily: theme.typography.fontFamily.primary,
  };

  const formStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.lg,
  };

  const footerStyles: React.CSSProperties = {
    marginTop: theme.spacing.xl,
    textAlign: 'center',
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.secondary,
    fontFamily: theme.typography.fontFamily.primary,
  };

  const linkStyles: React.CSSProperties = {
    color: theme.colors.primary.main,
    textDecoration: 'none',
    fontWeight: theme.typography.fontWeight.semibold,
    transition: theme.transitions.fast,
  };

  return (
    <div style={containerStyles}>
      <Header />
      <main style={mainStyles}>
        <div style={cardStyles}>
          <div style={topBorderStyles} />
          <div style={logoContainerStyles}>
            <div style={logoStyles}>🇮🇳</div>
            <h1 style={titleStyles}>{t('login.title')}</h1>
            <p style={subtitleStyles}>{t('login.subtitle')}</p>
          </div>

          {error && <div style={errorStyles}>{error}</div>}

          <form onSubmit={handleSubmit} style={formStyles}>
            <InputField
              label={t('login.email')}
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder={t('login.emailPlaceholder')}
              fullWidth
            />

            <InputField
              label={t('login.password')}
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder={t('login.passwordPlaceholder')}
              fullWidth
            />

            <PrimaryButton
              type="submit"
              disabled={loading}
              fullWidth
              size="lg"
            >
              {loading ? t('login.submitting') : t('login.submit')}
            </PrimaryButton>
          </form>

          <div style={footerStyles}>
            <p>
              {t('login.noAccount')}{' '}
              <Link to="/register" style={linkStyles}>
                {t('login.registerHere')}
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Login;
