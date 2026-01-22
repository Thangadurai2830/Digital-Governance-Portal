import React from 'react';
import { useTheme } from '../theme/ThemeProvider';
import { useLanguage } from '../context/LanguageContext';
import { Header, Footer } from '../components/GovDesignSystem';
import { ScrollToTop } from '../components/ScrollToTop';

const About: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();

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

  const heroStyles: React.CSSProperties = {
    background: `linear-gradient(135deg, ${theme.colors.primary.main} 0%, ${theme.colors.primary.dark} 100%)`,
    color: theme.colors.text.inverse,
    padding: `${theme.spacing['3xl']} ${theme.spacing.xl}`,
    textAlign: 'center',
    marginBottom: theme.spacing['2xl'],
    borderRadius: theme.borderRadius.lg,
    boxShadow: theme.shadows['2xl'],
  };

  const contentContainerStyles: React.CSSProperties = {
    maxWidth: '1200px',
    margin: '0 auto',
    width: '100%',
  };

  const sectionStyles: React.CSSProperties = {
    backgroundColor: theme.colors.background.default,
    padding: theme.spacing['2xl'],
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.xl,
    boxShadow: theme.shadows.md,
  };

  const titleStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize['3xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.lg,
  };

  const subtitleStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.md,
  };

  const textStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.secondary,
    lineHeight: theme.typography.lineHeight.relaxed,
    marginBottom: theme.spacing.md,
  };

  const valuesGridStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: theme.spacing.xl,
    marginTop: theme.spacing.xl,
  };

  const valueCardStyles: React.CSSProperties = {
    backgroundColor: theme.colors.background.default,
    padding: theme.spacing.xl,
    borderRadius: theme.borderRadius.lg,
    border: `2px solid ${theme.colors.border.light}`,
    textAlign: 'center',
    transition: theme.transitions.normal,
    cursor: 'pointer',
  };

  const statsGridStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: theme.spacing.lg,
    marginTop: theme.spacing.xl,
  };

  const statCardStyles: React.CSSProperties = {
    textAlign: 'center',
    padding: theme.spacing.xl,
    backgroundColor: theme.colors.primary.light + '20',
    borderRadius: theme.borderRadius.lg,
    border: `2px solid ${theme.colors.primary.light}`,
  };

  return (
    <div style={containerStyles}>
      <Header />
      <main style={mainStyles}>
        <div style={contentContainerStyles}>
          {/* Hero Section */}
          <div style={heroStyles}>
            <div style={{ fontSize: '64px', marginBottom: theme.spacing.md }}>🏛️</div>
            <h1
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize['4xl'],
                fontWeight: theme.typography.fontWeight.bold,
                marginBottom: theme.spacing.md,
                textShadow: '0 2px 4px rgba(0,0,0,0.2)',
              }}
            >
              About Digital Governance Portal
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
              Transforming citizen-government interactions through innovative digital solutions
            </p>
          </div>

          {/* Mission Section */}
          <div style={sectionStyles}>
            <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing.md, marginBottom: theme.spacing.lg }}>
              <div style={{ fontSize: '48px' }}>🎯</div>
              <h2 style={titleStyles}>Our Mission</h2>
            </div>
            <p style={textStyles}>
              To empower citizens by providing seamless, transparent, and efficient access to government services through cutting-edge digital technology. We strive to bridge the gap between citizens and government, making public services accessible to everyone, regardless of their location or technical expertise.
            </p>
            <p style={textStyles}>
              Our platform is designed to eliminate bureaucratic hurdles, reduce processing times, and enhance transparency in government operations. We believe that every citizen deserves quick, reliable, and secure access to essential government services.
            </p>
          </div>

          {/* Vision Section */}
          <div style={sectionStyles}>
            <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing.md, marginBottom: theme.spacing.lg }}>
              <div style={{ fontSize: '48px' }}>👁️</div>
              <h2 style={titleStyles}>Our Vision</h2>
            </div>
            <p style={textStyles}>
              To become India's most trusted and comprehensive digital governance platform, setting the standard for citizen-centric e-governance solutions. We envision a future where:
            </p>
            <ul style={{ ...textStyles, paddingLeft: theme.spacing.xl }}>
              <li style={{ marginBottom: theme.spacing.sm }}>Every government service is accessible online, 24/7</li>
              <li style={{ marginBottom: theme.spacing.sm }}>Citizens can complete transactions without visiting physical offices</li>
              <li style={{ marginBottom: theme.spacing.sm }}>Application processing is transparent and time-bound</li>
              <li style={{ marginBottom: theme.spacing.sm }}>Digital divide is eliminated through multilingual support</li>
              <li style={{ marginBottom: theme.spacing.sm }}>Data security and privacy are paramount</li>
            </ul>
          </div>

          {/* Core Values */}
          <div style={sectionStyles}>
            <h2 style={{ ...titleStyles, textAlign: 'center' }}>Our Core Values</h2>
            <div style={valuesGridStyles}>
              <div
                style={valueCardStyles}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = theme.shadows.xl;
                  e.currentTarget.style.borderColor = theme.colors.primary.main;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = theme.colors.border.light;
                }}
              >
                <div style={{ fontSize: '48px', marginBottom: theme.spacing.md }}>🔒</div>
                <h3 style={{ ...subtitleStyles, marginBottom: theme.spacing.sm }}>Security First</h3>
                <p style={textStyles}>
                  Robust security measures to protect citizen data and maintain privacy at all times
                </p>
              </div>

              <div
                style={valueCardStyles}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = theme.shadows.xl;
                  e.currentTarget.style.borderColor = theme.colors.primary.main;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = theme.colors.border.light;
                }}
              >
                <div style={{ fontSize: '48px', marginBottom: theme.spacing.md }}>🌐</div>
                <h3 style={{ ...subtitleStyles, marginBottom: theme.spacing.sm }}>Accessibility</h3>
                <p style={textStyles}>
                  Making services accessible to all citizens through multilingual support and simple interfaces
                </p>
              </div>

              <div
                style={valueCardStyles}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = theme.shadows.xl;
                  e.currentTarget.style.borderColor = theme.colors.primary.main;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = theme.colors.border.light;
                }}
              >
                <div style={{ fontSize: '48px', marginBottom: theme.spacing.md }}>🔍</div>
                <h3 style={{ ...subtitleStyles, marginBottom: theme.spacing.sm }}>Transparency</h3>
                <p style={textStyles}>
                  Complete visibility into application status and processing with real-time updates
                </p>
              </div>

              <div
                style={valueCardStyles}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = theme.shadows.xl;
                  e.currentTarget.style.borderColor = theme.colors.primary.main;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = theme.colors.border.light;
                }}
              >
                <div style={{ fontSize: '48px', marginBottom: theme.spacing.md }}>⚡</div>
                <h3 style={{ ...subtitleStyles, marginBottom: theme.spacing.sm }}>Efficiency</h3>
                <p style={textStyles}>
                  Streamlined processes that save time and eliminate unnecessary bureaucracy
                </p>
              </div>

              <div
                style={valueCardStyles}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = theme.shadows.xl;
                  e.currentTarget.style.borderColor = theme.colors.primary.main;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = theme.colors.border.light;
                }}
              >
                <div style={{ fontSize: '48px', marginBottom: theme.spacing.md }}>🤝</div>
                <h3 style={{ ...subtitleStyles, marginBottom: theme.spacing.sm }}>Citizen-Centric</h3>
                <p style={textStyles}>
                  Designed with citizens at the center, focusing on user experience and satisfaction
                </p>
              </div>

              <div
                style={valueCardStyles}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = theme.shadows.xl;
                  e.currentTarget.style.borderColor = theme.colors.primary.main;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = theme.colors.border.light;
                }}
              >
                <div style={{ fontSize: '48px', marginBottom: theme.spacing.md }}>🚀</div>
                <h3 style={{ ...subtitleStyles, marginBottom: theme.spacing.sm }}>Innovation</h3>
                <p style={textStyles}>
                  Continuous improvement through technology adoption and process optimization
                </p>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div style={sectionStyles}>
            <h2 style={{ ...titleStyles, textAlign: 'center', marginBottom: theme.spacing.xl }}>
              Our Impact in Numbers
            </h2>
            <div style={statsGridStyles}>
              <div style={statCardStyles}>
                <div
                  style={{
                    fontSize: theme.typography.fontSize['4xl'],
                    fontWeight: theme.typography.fontWeight.bold,
                    color: theme.colors.primary.main,
                    marginBottom: theme.spacing.sm,
                  }}
                >
                  150+
                </div>
                <div
                  style={{
                    fontFamily: theme.typography.fontFamily.primary,
                    fontSize: theme.typography.fontSize.base,
                    color: theme.colors.text.secondary,
                  }}
                >
                  Government Services
                </div>
              </div>

              <div style={statCardStyles}>
                <div
                  style={{
                    fontSize: theme.typography.fontSize['4xl'],
                    fontWeight: theme.typography.fontWeight.bold,
                    color: theme.colors.primary.main,
                    marginBottom: theme.spacing.sm,
                  }}
                >
                  1M+
                </div>
                <div
                  style={{
                    fontFamily: theme.typography.fontFamily.primary,
                    fontSize: theme.typography.fontSize.base,
                    color: theme.colors.text.secondary,
                  }}
                >
                  Registered Citizens
                </div>
              </div>

              <div style={statCardStyles}>
                <div
                  style={{
                    fontSize: theme.typography.fontSize['4xl'],
                    fontWeight: theme.typography.fontWeight.bold,
                    color: theme.colors.primary.main,
                    marginBottom: theme.spacing.sm,
                  }}
                >
                  5M+
                </div>
                <div
                  style={{
                    fontFamily: theme.typography.fontFamily.primary,
                    fontSize: theme.typography.fontSize.base,
                    color: theme.colors.text.secondary,
                  }}
                >
                  Applications Processed
                </div>
              </div>

              <div style={statCardStyles}>
                <div
                  style={{
                    fontSize: theme.typography.fontSize['4xl'],
                    fontWeight: theme.typography.fontWeight.bold,
                    color: theme.colors.primary.main,
                    marginBottom: theme.spacing.sm,
                  }}
                >
                  98%
                </div>
                <div
                  style={{
                    fontFamily: theme.typography.fontFamily.primary,
                    fontSize: theme.typography.fontSize.base,
                    color: theme.colors.text.secondary,
                  }}
                >
                  Satisfaction Rate
                </div>
              </div>

              <div style={statCardStyles}>
                <div
                  style={{
                    fontSize: theme.typography.fontSize['4xl'],
                    fontWeight: theme.typography.fontWeight.bold,
                    color: theme.colors.primary.main,
                    marginBottom: theme.spacing.sm,
                  }}
                >
                  24/7
                </div>
                <div
                  style={{
                    fontFamily: theme.typography.fontFamily.primary,
                    fontSize: theme.typography.fontSize.base,
                    color: theme.colors.text.secondary,
                  }}
                >
                  Service Availability
                </div>
              </div>

              <div style={statCardStyles}>
                <div
                  style={{
                    fontSize: theme.typography.fontSize['4xl'],
                    fontWeight: theme.typography.fontWeight.bold,
                    color: theme.colors.primary.main,
                    marginBottom: theme.spacing.sm,
                  }}
                >
                  4
                </div>
                <div
                  style={{
                    fontFamily: theme.typography.fontFamily.primary,
                    fontSize: theme.typography.fontSize.base,
                    color: theme.colors.text.secondary,
                  }}
                >
                  Languages Supported
                </div>
              </div>
            </div>
          </div>

          {/* Technology Section */}
          <div style={sectionStyles}>
            <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing.md, marginBottom: theme.spacing.lg }}>
              <div style={{ fontSize: '48px' }}>💻</div>
              <h2 style={titleStyles}>Technology & Innovation</h2>
            </div>
            <p style={textStyles}>
              Our platform leverages cutting-edge technology to deliver a seamless user experience:
            </p>
            <ul style={{ ...textStyles, paddingLeft: theme.spacing.xl }}>
              <li style={{ marginBottom: theme.spacing.sm }}>
                <strong>AI-Powered OCR:</strong> Automatic document verification and data extraction
              </li>
              <li style={{ marginBottom: theme.spacing.sm }}>
                <strong>Blockchain Integration:</strong> Secure and tamper-proof record keeping
              </li>
              <li style={{ marginBottom: theme.spacing.sm }}>
                <strong>Real-Time Tracking:</strong> Live status updates and notifications
              </li>
              <li style={{ marginBottom: theme.spacing.sm }}>
                <strong>Multi-Language Support:</strong> English, Hindi, Marathi, and Tamil interfaces
              </li>
              <li style={{ marginBottom: theme.spacing.sm }}>
                <strong>Mobile-First Design:</strong> Responsive interface accessible on all devices
              </li>
              <li style={{ marginBottom: theme.spacing.sm }}>
                <strong>Digital Payments:</strong> Multiple payment options with instant confirmation
              </li>
            </ul>
          </div>

          {/* Commitment Section */}
          <div
            style={{
              ...sectionStyles,
              background: `linear-gradient(135deg, ${theme.colors.accent.light}40 0%, ${theme.colors.primary.light}40 100%)`,
              border: `2px solid ${theme.colors.primary.main}`,
            }}
          >
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '64px', marginBottom: theme.spacing.md }}>🇮🇳</div>
              <h2 style={{ ...titleStyles, textAlign: 'center' }}>Our Commitment to India</h2>
              <p style={{ ...textStyles, maxWidth: '800px', margin: '0 auto', fontSize: theme.typography.fontSize.lg }}>
                We are dedicated to supporting India's vision of Digital India, making government services accessible to every citizen, and contributing to the nation's progress through technology-driven governance solutions. Together, we're building a more connected, transparent, and efficient India.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default About;

