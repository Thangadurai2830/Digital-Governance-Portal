import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../../theme/ThemeProvider';

export const Footer: React.FC = () => {
  const { theme } = useTheme();

  const footerStyles: React.CSSProperties = {
    backgroundColor: theme.colors.primary.dark,
    color: theme.colors.text.inverse,
    padding: `${theme.spacing['3xl']} ${theme.spacing.lg}`,
    marginTop: 'auto',
    borderTop: `5px solid ${theme.colors.primary.main}`,
    background: `linear-gradient(180deg, ${theme.colors.primary.dark} 0%, #0F172A 100%)`,
    boxShadow: '0 -4px 16px rgba(0, 0, 0, 0.1)',
  };

  const containerStyles: React.CSSProperties = {
    maxWidth: '1280px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: theme.spacing.xl,
  };

  const sectionStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.md,
  };

  const titleStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.base,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.inverse,
    margin: 0,
  };

  const linkStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.neutral.gray300,
    textDecoration: 'none',
    transition: theme.transitions.fast,
  };

  const linkHoverStyles = {
    color: theme.colors.text.inverse,
    textDecoration: 'underline',
  };

  const bottomStyles: React.CSSProperties = {
    maxWidth: '1280px',
    margin: `${theme.spacing['2xl']} auto 0`,
    paddingTop: theme.spacing.xl,
    borderTop: `2px solid ${theme.colors.neutral.gray700}`,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: theme.spacing.md,
  };

  const copyrightStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.neutral.gray400,
    margin: 0,
  };

  return (
    <footer style={footerStyles} role="contentinfo">
      <div style={containerStyles}>
        <div style={sectionStyles}>
          <div style={{ marginBottom: theme.spacing.md }}>
            <div
              style={{
                width: '60px',
                height: '60px',
                background: `linear-gradient(135deg, ${theme.colors.primary.light} 0%, ${theme.colors.primary.main} 100%)`,
                borderRadius: theme.borderRadius.lg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '32px',
                marginBottom: theme.spacing.md,
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
                border: '2px solid rgba(255, 255, 255, 0.2)',
              }}
            >
              🇮🇳
            </div>
            <h3 style={{ ...titleStyles, fontSize: theme.typography.fontSize.xl, marginBottom: theme.spacing.sm, fontWeight: theme.typography.fontWeight.extrabold, letterSpacing: '-0.5px' }}>
              Digital Governance Portal
            </h3>
            <p
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.sm,
                color: theme.colors.neutral.gray300,
                margin: 0,
                lineHeight: theme.typography.lineHeight.relaxed,
              }}
            >
              Empowering citizens with seamless access to government services
            </p>
          </div>
        </div>

        <div style={sectionStyles}>
          <h3 style={titleStyles}>Quick Links</h3>
          <Link 
            to="/services" 
            style={linkStyles}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, linkHoverStyles)}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = theme.colors.neutral.gray300;
              e.currentTarget.style.textDecoration = 'none';
            }}
          >
            All Services
          </Link>
          <Link 
            to="/about" 
            style={linkStyles}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, linkHoverStyles)}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = theme.colors.neutral.gray300;
              e.currentTarget.style.textDecoration = 'none';
            }}
          >
            About Us
          </Link>
          <Link 
            to="/help" 
            style={linkStyles}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, linkHoverStyles)}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = theme.colors.neutral.gray300;
              e.currentTarget.style.textDecoration = 'none';
            }}
          >
            Help & Support
          </Link>
          <Link 
            to="/contact" 
            style={linkStyles}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, linkHoverStyles)}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = theme.colors.neutral.gray300;
              e.currentTarget.style.textDecoration = 'none';
            }}
          >
            Contact Us
          </Link>
        </div>

        <div style={sectionStyles}>
          <h3 style={titleStyles}>Services</h3>
          <Link 
            to="/services/licenses" 
            style={linkStyles}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, linkHoverStyles)}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = theme.colors.neutral.gray300;
              e.currentTarget.style.textDecoration = 'none';
            }}
          >
            Licenses
          </Link>
          <Link 
            to="/services/permits" 
            style={linkStyles}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, linkHoverStyles)}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = theme.colors.neutral.gray300;
              e.currentTarget.style.textDecoration = 'none';
            }}
          >
            Permits
          </Link>
          <Link 
            to="/services/registrations" 
            style={linkStyles}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, linkHoverStyles)}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = theme.colors.neutral.gray300;
              e.currentTarget.style.textDecoration = 'none';
            }}
          >
            Registrations
          </Link>
          <Link 
            to="/services/certificates" 
            style={linkStyles}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, linkHoverStyles)}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = theme.colors.neutral.gray300;
              e.currentTarget.style.textDecoration = 'none';
            }}
          >
            Certificates
          </Link>
        </div>

        <div style={sectionStyles}>
          <h3 style={titleStyles}>Legal & Policies</h3>
          <Link 
            to="/privacy-policy" 
            style={linkStyles}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, linkHoverStyles)}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = theme.colors.neutral.gray300;
              e.currentTarget.style.textDecoration = 'none';
            }}
          >
            Privacy Policy
          </Link>
          <Link 
            to="/terms-of-service" 
            style={linkStyles}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, linkHoverStyles)}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = theme.colors.neutral.gray300;
              e.currentTarget.style.textDecoration = 'none';
            }}
          >
            Terms of Service
          </Link>
          <Link 
            to="/accessibility" 
            style={linkStyles}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, linkHoverStyles)}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = theme.colors.neutral.gray300;
              e.currentTarget.style.textDecoration = 'none';
            }}
          >
            Accessibility
          </Link>
          <Link 
            to="/grievance-redressal" 
            style={linkStyles}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, linkHoverStyles)}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = theme.colors.neutral.gray300;
              e.currentTarget.style.textDecoration = 'none';
            }}
          >
            Grievance Redressal
          </Link>
        </div>

        <div style={sectionStyles}>
          <h3 style={titleStyles}>Contact Support</h3>
          <div style={{ marginBottom: theme.spacing.sm }}>
            <p
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.xs,
                color: theme.colors.neutral.gray400,
                margin: `0 0 ${theme.spacing.xs} 0`,
                fontWeight: theme.typography.fontWeight.medium,
              }}
            >
              Email:
            </p>
            <a
              href="mailto:support@governance-portal.gov.in"
              style={linkStyles}
              aria-label="Email support"
            >
              support@governance-portal.gov.in
            </a>
          </div>
          <div>
            <p
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.xs,
                color: theme.colors.neutral.gray400,
                margin: `0 0 ${theme.spacing.xs} 0`,
                fontWeight: theme.typography.fontWeight.medium,
              }}
            >
              Helpline:
            </p>
            <a
              href="tel:+91-1800-XXX-XXXX"
              style={linkStyles}
              aria-label="Call support"
            >
              +91-1800-XXX-XXXX
            </a>
          </div>
          <div style={{ marginTop: theme.spacing.md }}>
            <p
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.xs,
                color: theme.colors.neutral.gray400,
                margin: `0 0 ${theme.spacing.xs} 0`,
                fontWeight: theme.typography.fontWeight.medium,
              }}
            >
              Working Hours:
            </p>
            <p
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.sm,
                color: theme.colors.neutral.gray300,
                margin: 0,
              }}
            >
              Monday - Saturday<br />
              9:00 AM - 6:00 PM IST
            </p>
          </div>
        </div>
      </div>

      <div style={bottomStyles}>
        <p style={copyrightStyles}>
          © {new Date().getFullYear()} Digital Governance Portal. All rights reserved.
        </p>
        <div style={{ display: 'flex', gap: theme.spacing.lg, flexWrap: 'wrap' }}>
          <p style={copyrightStyles}>
            Government of India Initiative
          </p>
          <p style={copyrightStyles}>
            Secured by Aadhaar Authentication
          </p>
        </div>
      </div>
    </footer>
  );
};

