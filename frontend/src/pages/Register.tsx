import React, { useState, FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../theme/ThemeProvider';
import { authService } from '../services/authService';
import { Header, Footer, PrimaryButton, InputField, SelectDropdown, OTPInput } from '../components/GovDesignSystem';

const Register: React.FC = () => {
  const [formData, setFormData] = useState({
    citizenId: '',
    aadhaarNumber: '',
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: 'male' as 'male' | 'female' | 'other',
    phone: '',
    street: '',
    city: '',
    state: '',
    pincode: '',
    country: 'India',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [sendingOtp, setSendingOtp] = useState(false);

  const { register } = useAuth();
  const { t } = useLanguage();
  const { theme } = useTheme();
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSendOTP = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError(t('register.passwordMismatch'));
      return;
    }

    if (formData.password.length < 6) {
      setError(t('register.passwordMinLength'));
      return;
    }

    if (!/^\d{12}$/.test(formData.aadhaarNumber)) {
      setError(t('register.aadhaarInvalid'));
      return;
    }

    if (!formData.email) {
      setError(t('register.emailRequired'));
      return;
    }

    setSendingOtp(true);

    try {
      await authService.sendRegistrationOTP(formData.email);
      setOtpSent(true);
    } catch (err: any) {
      setError(
        err.response?.data?.error?.message ||
        err.message ||
        t('register.error')
      );
    } finally {
      setSendingOtp(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!otp || otp.length !== 6) {
      setError(t('register.otpInvalid'));
      return;
    }

    setLoading(true);

    try {
      await register({
        citizenId: formData.citizenId,
        aadhaarNumber: formData.aadhaarNumber,
        email: formData.email,
        password: formData.password,
        otp: otp,
        profile: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          dateOfBirth: formData.dateOfBirth,
          gender: formData.gender,
          phone: formData.phone,
          address: {
            street: formData.street,
            city: formData.city,
            state: formData.state,
            pincode: formData.pincode,
            country: formData.country,
          },
        },
      });
      navigate('/dashboard', { replace: true });
    } catch (err: any) {
      setError(
        err.response?.data?.error?.message ||
        err.message ||
        t('register.error')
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
    padding: theme.spacing.xl,
    background: `linear-gradient(135deg, ${theme.colors.primary.light}05 0%, ${theme.colors.background.default} 50%, ${theme.colors.secondary.light}05 100%)`,
  };

  const cardStyles: React.CSSProperties = {
    backgroundColor: theme.colors.background.paper,
    borderRadius: theme.borderRadius['2xl'],
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15), 0 8px 24px rgba(0, 0, 0, 0.08)',
    padding: theme.spacing['3xl'],
    maxWidth: '1000px',
    margin: '0 auto',
    border: `2px solid ${theme.colors.border.light}`,
    position: 'relative',
    overflow: 'hidden',
    background: 'linear-gradient(to bottom, #FFFFFF 0%, #F9FAFB 100%)',
  };

  const topBorderStyles: React.CSSProperties = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: `linear-gradient(90deg, ${theme.colors.primary.main} 0%, ${theme.colors.secondary.main} 100%)`,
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

  const sectionStyles: React.CSSProperties = {
    marginBottom: theme.spacing['2xl'],
    paddingBottom: theme.spacing.xl,
    borderBottom: `2px solid ${theme.colors.border.light}`,
    position: 'relative',
  };

  const sectionTitleStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.primary.main,
    marginBottom: theme.spacing.lg,
    paddingBottom: theme.spacing.sm,
    borderBottom: `3px solid ${theme.colors.primary.main}30`,
    display: 'inline-block',
  };

  const rowStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: theme.spacing.lg,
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

  const infoStyles: React.CSSProperties = {
    backgroundColor: theme.colors.primary.main + '15',
    color: theme.colors.primary.dark,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.lg,
    fontSize: theme.typography.fontSize.sm,
    border: `1px solid ${theme.colors.primary.main}30`,
    fontFamily: theme.typography.fontFamily.primary,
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
          <h1 style={titleStyles}>{t('register.title')}</h1>
          <p style={subtitleStyles}>{t('register.subtitle')}</p>

          {error && <div style={errorStyles}>{error}</div>}

          {otpSent && (
            <div style={infoStyles}>
              {t('register.otpSent').replace('{email}', formData.email)}
            </div>
          )}

          <form onSubmit={otpSent ? handleSubmit : handleSendOTP} style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing.lg }}>
            <div style={sectionStyles}>
              <h3 style={sectionTitleStyles}>{t('register.personalInfo')}</h3>
              <div style={rowStyles}>
                <InputField
                  label={t('register.citizenId')}
                  type="text"
                  name="citizenId"
                  value={formData.citizenId}
                  onChange={handleChange}
                  required
                  fullWidth
                />
                <InputField
                  label={t('register.aadhaarNumber')}
                  type="text"
                  name="aadhaarNumber"
                  value={formData.aadhaarNumber}
                  onChange={handleChange}
                  required
                  maxLength={12}
                  fullWidth
                />
              </div>
              <div style={rowStyles}>
                <InputField
                  label={t('register.firstName')}
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  fullWidth
                />
                <InputField
                  label={t('register.lastName')}
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  fullWidth
                />
              </div>
              <div style={rowStyles}>
                <InputField
                  label={t('register.dateOfBirth')}
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  required
                  fullWidth
                />
                <SelectDropdown
                  label={t('register.gender')}
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  required
                  options={[
                    { value: 'male', label: t('register.male') },
                    { value: 'female', label: t('register.female') },
                    { value: 'other', label: t('register.other') },
                  ]}
                  fullWidth
                />
              </div>
            </div>

            <div style={sectionStyles}>
              <h3 style={sectionTitleStyles}>{t('register.contactInfo')}</h3>
              <div style={rowStyles}>
                <InputField
                  label={t('register.email')}
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  fullWidth
                />
                <InputField
                  label={t('register.phone')}
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  fullWidth
                />
              </div>
            </div>

            <div style={sectionStyles}>
              <h3 style={sectionTitleStyles}>{t('register.address')}</h3>
              <InputField
                label={t('register.street')}
                type="text"
                name="street"
                value={formData.street}
                onChange={handleChange}
                required
                fullWidth
              />
              <div style={rowStyles}>
                <InputField
                  label={t('register.city')}
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  fullWidth
                />
                <InputField
                  label={t('register.state')}
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  required
                  fullWidth
                />
              </div>
              <div style={rowStyles}>
                <InputField
                  label={t('register.pincode')}
                  type="text"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  required
                  fullWidth
                />
                <InputField
                  label={t('register.country')}
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  required
                  fullWidth
                />
              </div>
            </div>

            <div style={sectionStyles}>
              <h3 style={sectionTitleStyles}>{t('register.accountSecurity')}</h3>
              <div style={rowStyles}>
                <InputField
                  label={t('register.password')}
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength={6}
                  disabled={otpSent}
                  fullWidth
                />
                <InputField
                  label={t('register.confirmPassword')}
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  disabled={otpSent}
                  fullWidth
                />
              </div>
            </div>

            {otpSent && (
              <div style={sectionStyles}>
                <h3 style={sectionTitleStyles}>{t('register.emailVerification')}</h3>
                <div style={{ marginBottom: theme.spacing.md }}>
                  <label style={{ display: 'block', marginBottom: theme.spacing.sm, fontFamily: theme.typography.fontFamily.primary, fontSize: theme.typography.fontSize.sm, fontWeight: theme.typography.fontWeight.medium, color: theme.colors.text.primary }}>
                    {t('register.enterOTP')}
                  </label>
                  <OTPInput
                    length={6}
                    value={otp}
                    onChange={setOtp}
                    error={error && otp.length > 0 ? error : undefined}
                    autoFocus
                  />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setOtpSent(false);
                    setOtp('');
                    setError('');
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: theme.colors.primary.main,
                    cursor: 'pointer',
                    fontSize: theme.typography.fontSize.sm,
                    textDecoration: 'underline',
                    padding: 0,
                    fontFamily: theme.typography.fontFamily.primary,
                  }}
                >
                  {t('register.changeEmail')}
                </button>
              </div>
            )}

            <PrimaryButton
              type="submit"
              disabled={loading || sendingOtp || (otpSent && otp.length !== 6)}
              fullWidth
              size="lg"
            >
              {sendingOtp
                ? t('register.sendingOTP')
                : otpSent
                ? loading
                  ? t('register.registering')
                  : t('register.verifyRegister')
                : t('register.sendOTP')}
            </PrimaryButton>
          </form>

          <div style={footerStyles}>
            <p>
              {t('register.hasAccount')}{' '}
              <Link to="/login" style={linkStyles}>
                {t('register.loginHere')}
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Register;

