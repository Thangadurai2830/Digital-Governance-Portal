import React, { useState } from 'react';
import { useTheme } from '../theme/ThemeProvider';
import { useLanguage } from '../context/LanguageContext';
import {
  Header,
  Footer,
  PrimaryButton,
  SecondaryButton,
  InputField,
  SelectDropdown,
  AlertBanner,
} from '../components/GovDesignSystem';
import { ScrollToTop } from '../components/ScrollToTop';

const Contact: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    category: 'general',
    message: '',
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const categories = [
    { value: 'general', label: 'General Inquiry' },
    { value: 'technical', label: 'Technical Support' },
    { value: 'application', label: 'Application Issue' },
    { value: 'payment', label: 'Payment Issue' },
    { value: 'document', label: 'Document Verification' },
    { value: 'feedback', label: 'Feedback' },
    { value: 'complaint', label: 'Complaint' },
  ];

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = 'Phone number must be 10 digits';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 20) {
      newErrors.message = 'Message must be at least 20 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        category: 'general',
        message: '',
      });
      setTimeout(() => setSuccess(false), 5000);
    }, 1500);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      category: 'general',
      message: '',
    });
    setErrors({});
  };

  const containerStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    backgroundColor: theme.colors.background.paper,
  };

  const mainStyles: React.CSSProperties = {
    flex: 1,
    padding: theme.spacing.xl,
  };

  const contentContainerStyles: React.CSSProperties = {
    maxWidth: '1200px',
    margin: '0 auto',
    width: '100%',
  };

  const heroStyles: React.CSSProperties = {
    background: `linear-gradient(135deg, ${theme.colors.accent.main} 0%, ${theme.colors.accent.dark} 100%)`,
    color: theme.colors.text.inverse,
    padding: `${theme.spacing['3xl']} ${theme.spacing.xl}`,
    textAlign: 'center',
    marginBottom: theme.spacing['2xl'],
    borderRadius: theme.borderRadius.lg,
    boxShadow: theme.shadows['2xl'],
  };

  const gridStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: theme.spacing.xl,
    marginBottom: theme.spacing.xl,
  };

  const sectionStyles: React.CSSProperties = {
    backgroundColor: theme.colors.background.default,
    padding: theme.spacing['2xl'],
    borderRadius: theme.borderRadius.lg,
    boxShadow: theme.shadows.md,
  };

  const contactInfoStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'flex-start',
    gap: theme.spacing.md,
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.background.paper,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    border: `1px solid ${theme.colors.border.light}`,
  };

  return (
    <div style={containerStyles}>
      <Header />
      <main style={mainStyles}>
        <div style={contentContainerStyles}>
          {/* Hero Section */}
          <div style={heroStyles}>
            <div style={{ fontSize: '64px', marginBottom: theme.spacing.md }}>📞</div>
            <h1
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize['4xl'],
                fontWeight: theme.typography.fontWeight.bold,
                marginBottom: theme.spacing.md,
                textShadow: '0 2px 4px rgba(0,0,0,0.2)',
              }}
            >
              Contact Us
            </h1>
            <p
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.lg,
                maxWidth: '800px',
                margin: '0 auto',
                opacity: 0.95,
              }}
            >
              Get in touch with us - We're here to help you with any questions or concerns
            </p>
          </div>

          {success && (
            <AlertBanner
              type="success"
              message="Your message has been sent successfully! We'll get back to you within 24-48 hours."
              dismissible
              onDismiss={() => setSuccess(false)}
            />
          )}

          {/* Main Content Grid */}
          <div style={gridStyles}>
            {/* Contact Form */}
            <div style={sectionStyles}>
              <h2
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize['2xl'],
                  fontWeight: theme.typography.fontWeight.bold,
                  color: theme.colors.text.primary,
                  marginBottom: theme.spacing.lg,
                }}
              >
                📝 Send us a Message
              </h2>
              <form onSubmit={handleSubmit}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing.lg }}>
                  <InputField
                    label="Full Name *"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Enter your full name"
                    error={errors.name}
                    required
                    fullWidth
                  />

                  <InputField
                    label="Email Address *"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="your.email@example.com"
                    error={errors.email}
                    required
                    fullWidth
                  />

                  <InputField
                    label="Phone Number *"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="10-digit phone number"
                    error={errors.phone}
                    required
                    fullWidth
                  />

                  <SelectDropdown
                    label="Category *"
                    options={categories}
                    value={formData.category}
                    onChange={(e) => handleChange('category', e.target.value)}
                    required
                    fullWidth
                  />

                  <InputField
                    label="Subject *"
                    value={formData.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    placeholder="Brief subject of your inquiry"
                    error={errors.subject}
                    required
                    fullWidth
                  />

                  <div>
                    <label
                      style={{
                        display: 'block',
                        marginBottom: theme.spacing.sm,
                        fontFamily: theme.typography.fontFamily.primary,
                        fontSize: theme.typography.fontSize.sm,
                        fontWeight: theme.typography.fontWeight.medium,
                        color: theme.colors.text.primary,
                      }}
                    >
                      Message *
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Describe your inquiry in detail (minimum 20 characters)"
                      rows={6}
                      style={{
                        width: '100%',
                        padding: theme.spacing.md,
                        fontFamily: theme.typography.fontFamily.primary,
                        fontSize: theme.typography.fontSize.base,
                        border: `1px solid ${
                          errors.message ? theme.colors.status.error : theme.colors.border.default
                        }`,
                        borderRadius: theme.borderRadius.md,
                        outline: 'none',
                        resize: 'vertical',
                      }}
                    />
                    {errors.message && (
                      <span
                        style={{
                          display: 'block',
                          marginTop: theme.spacing.xs,
                          fontFamily: theme.typography.fontFamily.primary,
                          fontSize: theme.typography.fontSize.xs,
                          color: theme.colors.status.error,
                        }}
                      >
                        {errors.message}
                      </span>
                    )}
                  </div>

                  <div style={{ display: 'flex', gap: theme.spacing.md, justifyContent: 'flex-end' }}>
                    <SecondaryButton type="button" onClick={handleReset}>
                      Reset
                    </SecondaryButton>
                    <PrimaryButton type="submit" disabled={submitting} isLoading={submitting}>
                      {submitting ? 'Sending...' : 'Send Message'}
                    </PrimaryButton>
                  </div>
                </div>
              </form>
            </div>

            {/* Contact Information */}
            <div>
              <div style={sectionStyles}>
                <h2
                  style={{
                    fontFamily: theme.typography.fontFamily.primary,
                    fontSize: theme.typography.fontSize['2xl'],
                    fontWeight: theme.typography.fontWeight.bold,
                    color: theme.colors.text.primary,
                    marginBottom: theme.spacing.lg,
                  }}
                >
                  📍 Contact Information
                </h2>

                <div style={contactInfoStyles}>
                  <div style={{ fontSize: '32px', minWidth: '40px' }}>📧</div>
                  <div>
                    <h3
                      style={{
                        fontFamily: theme.typography.fontFamily.primary,
                        fontSize: theme.typography.fontSize.base,
                        fontWeight: theme.typography.fontWeight.semibold,
                        color: theme.colors.text.primary,
                        marginBottom: theme.spacing.xs,
                      }}
                    >
                      Email
                    </h3>
                    <p
                      style={{
                        fontFamily: theme.typography.fontFamily.primary,
                        fontSize: theme.typography.fontSize.sm,
                        color: theme.colors.text.secondary,
                        margin: 0,
                      }}
                    >
                      support@digitalgovernance.gov.in
                    </p>
                    <p
                      style={{
                        fontFamily: theme.typography.fontFamily.primary,
                        fontSize: theme.typography.fontSize.sm,
                        color: theme.colors.text.secondary,
                        margin: 0,
                      }}
                    >
                      info@digitalgovernance.gov.in
                    </p>
                  </div>
                </div>

                <div style={contactInfoStyles}>
                  <div style={{ fontSize: '32px', minWidth: '40px' }}>📞</div>
                  <div>
                    <h3
                      style={{
                        fontFamily: theme.typography.fontFamily.primary,
                        fontSize: theme.typography.fontSize.base,
                        fontWeight: theme.typography.fontWeight.semibold,
                        color: theme.colors.text.primary,
                        marginBottom: theme.spacing.xs,
                      }}
                    >
                      Phone
                    </h3>
                    <p
                      style={{
                        fontFamily: theme.typography.fontFamily.primary,
                        fontSize: theme.typography.fontSize.sm,
                        color: theme.colors.text.secondary,
                        margin: 0,
                      }}
                    >
                      Toll Free: 1800-XXX-XXXX
                    </p>
                    <p
                      style={{
                        fontFamily: theme.typography.fontFamily.primary,
                        fontSize: theme.typography.fontSize.sm,
                        color: theme.colors.text.secondary,
                        margin: 0,
                      }}
                    >
                      Helpline: +91-11-XXXX-XXXX
                    </p>
                  </div>
                </div>

                <div style={contactInfoStyles}>
                  <div style={{ fontSize: '32px', minWidth: '40px' }}>🏢</div>
                  <div>
                    <h3
                      style={{
                        fontFamily: theme.typography.fontFamily.primary,
                        fontSize: theme.typography.fontSize.base,
                        fontWeight: theme.typography.fontWeight.semibold,
                        color: theme.colors.text.primary,
                        marginBottom: theme.spacing.xs,
                      }}
                    >
                      Office Address
                    </h3>
                    <p
                      style={{
                        fontFamily: theme.typography.fontFamily.primary,
                        fontSize: theme.typography.fontSize.sm,
                        color: theme.colors.text.secondary,
                        margin: 0,
                        lineHeight: theme.typography.lineHeight.relaxed,
                      }}
                    >
                      Digital Governance Portal<br />
                      Ministry of Electronics & IT<br />
                      Electronics Niketan, 6 CGO Complex<br />
                      New Delhi - 110003, India
                    </p>
                  </div>
                </div>

                <div style={contactInfoStyles}>
                  <div style={{ fontSize: '32px', minWidth: '40px' }}>⏰</div>
                  <div>
                    <h3
                      style={{
                        fontFamily: theme.typography.fontFamily.primary,
                        fontSize: theme.typography.fontSize.base,
                        fontWeight: theme.typography.fontWeight.semibold,
                        color: theme.colors.text.primary,
                        marginBottom: theme.spacing.xs,
                      }}
                    >
                      Support Hours
                    </h3>
                    <p
                      style={{
                        fontFamily: theme.typography.fontFamily.primary,
                        fontSize: theme.typography.fontSize.sm,
                        color: theme.colors.text.secondary,
                        margin: 0,
                      }}
                    >
                      Monday - Friday: 9:00 AM - 6:00 PM IST
                    </p>
                    <p
                      style={{
                        fontFamily: theme.typography.fontFamily.primary,
                        fontSize: theme.typography.fontSize.sm,
                        color: theme.colors.text.secondary,
                        margin: 0,
                      }}
                    >
                      Saturday: 9:00 AM - 1:00 PM IST
                    </p>
                    <p
                      style={{
                        fontFamily: theme.typography.fontFamily.primary,
                        fontSize: theme.typography.fontSize.sm,
                        color: theme.colors.status.warning,
                        margin: 0,
                        fontWeight: theme.typography.fontWeight.medium,
                      }}
                    >
                      (Closed on Sundays & Public Holidays)
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div style={{ ...sectionStyles, marginTop: theme.spacing.xl }}>
                <h3
                  style={{
                    fontFamily: theme.typography.fontFamily.primary,
                    fontSize: theme.typography.fontSize.lg,
                    fontWeight: theme.typography.fontWeight.semibold,
                    color: theme.colors.text.primary,
                    marginBottom: theme.spacing.md,
                  }}
                >
                  🔗 Quick Links
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing.sm }}>
                  <a
                    href="/help"
                    style={{
                      fontFamily: theme.typography.fontFamily.primary,
                      fontSize: theme.typography.fontSize.base,
                      color: theme.colors.primary.main,
                      textDecoration: 'none',
                      transition: theme.transitions.fast,
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.textDecoration = 'underline')}
                    onMouseLeave={(e) => (e.currentTarget.style.textDecoration = 'none')}
                  >
                    📚 Help & Support Center
                  </a>
                  <a
                    href="/services"
                    style={{
                      fontFamily: theme.typography.fontFamily.primary,
                      fontSize: theme.typography.fontSize.base,
                      color: theme.colors.primary.main,
                      textDecoration: 'none',
                      transition: theme.transitions.fast,
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.textDecoration = 'underline')}
                    onMouseLeave={(e) => (e.currentTarget.style.textDecoration = 'none')}
                  >
                    🔍 Browse Services
                  </a>
                  <a
                    href="/dashboard"
                    style={{
                      fontFamily: theme.typography.fontFamily.primary,
                      fontSize: theme.typography.fontSize.base,
                      color: theme.colors.primary.main,
                      textDecoration: 'none',
                      transition: theme.transitions.fast,
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.textDecoration = 'underline')}
                    onMouseLeave={(e) => (e.currentTarget.style.textDecoration = 'none')}
                  >
                    📊 My Dashboard
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Emergency Contact */}
          <div
            style={{
              ...sectionStyles,
              background: `linear-gradient(135deg, ${theme.colors.status.error}20 0%, ${theme.colors.status.warning}20 100%)`,
              border: `2px solid ${theme.colors.status.error}`,
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '64px', marginBottom: theme.spacing.md }}>🚨</div>
              <h2
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize['2xl'],
                  fontWeight: theme.typography.fontWeight.bold,
                  color: theme.colors.text.primary,
                  marginBottom: theme.spacing.md,
                }}
              >
                Emergency or Urgent Issues?
              </h2>
              <p
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.base,
                  color: theme.colors.text.secondary,
                  maxWidth: '600px',
                  margin: `0 auto ${theme.spacing.md}`,
                }}
              >
                For critical issues requiring immediate attention, please call our 24/7 emergency helpline
              </p>
              <a
                href="tel:1800XXXXXXX"
                style={{
                  display: 'inline-block',
                  padding: `${theme.spacing.md} ${theme.spacing.xl}`,
                  backgroundColor: theme.colors.status.error,
                  color: theme.colors.text.inverse,
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.lg,
                  fontWeight: theme.typography.fontWeight.bold,
                  textDecoration: 'none',
                  borderRadius: theme.borderRadius.md,
                  transition: theme.transitions.fast,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.05)';
                  e.currentTarget.style.boxShadow = theme.shadows.xl;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                📞 1800-XXX-XXXX
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Contact;

