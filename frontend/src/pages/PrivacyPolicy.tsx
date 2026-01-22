import React from 'react';
import { useTheme } from '../theme/ThemeProvider';
import { useLanguage } from '../context/LanguageContext';
import { Header, Footer } from '../components/GovDesignSystem';
import { ScrollToTop } from '../components/ScrollToTop';

const PrivacyPolicy: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();

  const pageStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
  };

  const heroStyles: React.CSSProperties = {
    background: `linear-gradient(135deg, ${theme.colors.primary.dark} 0%, ${theme.colors.primary.main} 100%)`,
    color: theme.colors.text.inverse,
    padding: `${theme.spacing['3xl']} ${theme.spacing.lg}`,
    textAlign: 'center',
  };

  const contentStyles: React.CSSProperties = {
    flex: 1,
    padding: `${theme.spacing['2xl']} ${theme.spacing.lg}`,
    maxWidth: '1000px',
    margin: '0 auto',
    width: '100%',
  };

  const sectionStyles: React.CSSProperties = {
    marginBottom: theme.spacing['2xl'],
  };

  const headingStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize['2xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.primary.main,
    marginBottom: theme.spacing.lg,
    borderLeft: `4px solid ${theme.colors.primary.main}`,
    paddingLeft: theme.spacing.md,
  };

  const textStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.primary,
    lineHeight: theme.typography.lineHeight.relaxed,
    marginBottom: theme.spacing.md,
  };

  const listStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.primary,
    lineHeight: theme.typography.lineHeight.relaxed,
    marginLeft: theme.spacing.xl,
    marginBottom: theme.spacing.md,
  };

  return (
    <div style={pageStyles}>
      <Header />
      
      <section style={heroStyles}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h1 style={{
            fontFamily: theme.typography.fontFamily.primary,
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            fontWeight: theme.typography.fontWeight.bold,
            marginBottom: theme.spacing.md,
            lineHeight: theme.typography.lineHeight.tight,
          }}>
            Privacy Policy
          </h1>
          <p style={{
            fontFamily: theme.typography.fontFamily.primary,
            fontSize: theme.typography.fontSize.lg,
            opacity: 0.95,
          }}>
            Your privacy is important to us. Learn how we collect, use, and protect your personal information.
          </p>
          <p style={{
            fontFamily: theme.typography.fontFamily.primary,
            fontSize: theme.typography.fontSize.sm,
            marginTop: theme.spacing.md,
            opacity: 0.9,
          }}>
            Last Updated: January 19, 2026
          </p>
        </div>
      </section>

      <main style={contentStyles}>
        <ScrollToTop />

        <section style={sectionStyles}>
          <h2 style={headingStyles}>1. Introduction</h2>
          <p style={textStyles}>
            This Privacy Policy describes how the Digital Governance Portal ("we", "us", or "our") collects, uses, 
            and protects your personal information when you use our services. We are committed to ensuring the 
            privacy and security of your personal data in compliance with applicable data protection laws.
          </p>
          <p style={textStyles}>
            By using our portal, you consent to the collection and use of information as described in this policy.
          </p>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>2. Information We Collect</h2>
          <p style={textStyles}>We collect the following types of information:</p>
          
          <h3 style={{
            ...headingStyles,
            fontSize: theme.typography.fontSize.xl,
            marginTop: theme.spacing.lg,
          }}>
            2.1 Personal Information
          </h3>
          <ul style={listStyles}>
            <li>Name, date of birth, and gender</li>
            <li>Contact information (email address, phone number, postal address)</li>
            <li>Government-issued identification numbers (Aadhaar, PAN, etc.)</li>
            <li>Biometric data (for identity verification purposes)</li>
            <li>Documents uploaded for service applications</li>
          </ul>

          <h3 style={{
            ...headingStyles,
            fontSize: theme.typography.fontSize.xl,
            marginTop: theme.spacing.lg,
          }}>
            2.2 Usage Information
          </h3>
          <ul style={listStyles}>
            <li>Log data (IP address, browser type, access times)</li>
            <li>Device information (device type, operating system)</li>
            <li>Service usage patterns and preferences</li>
            <li>Application and transaction history</li>
          </ul>

          <h3 style={{
            ...headingStyles,
            fontSize: theme.typography.fontSize.xl,
            marginTop: theme.spacing.lg,
          }}>
            2.3 Cookies and Tracking Technologies
          </h3>
          <p style={textStyles}>
            We use cookies and similar tracking technologies to enhance your experience, analyze site traffic, 
            and understand user preferences. You can control cookie settings through your browser preferences.
          </p>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>3. How We Use Your Information</h2>
          <p style={textStyles}>We use your information for the following purposes:</p>
          <ul style={listStyles}>
            <li><strong>Service Delivery:</strong> To process your applications for government services and licenses</li>
            <li><strong>Identity Verification:</strong> To verify your identity and prevent fraud</li>
            <li><strong>Communication:</strong> To send you notifications, updates, and important announcements</li>
            <li><strong>Improvement:</strong> To improve our services, user experience, and portal functionality</li>
            <li><strong>Legal Compliance:</strong> To comply with legal obligations and government regulations</li>
            <li><strong>Analytics:</strong> To analyze usage patterns and generate statistical reports</li>
          </ul>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>4. Information Sharing and Disclosure</h2>
          <p style={textStyles}>
            We may share your information with:
          </p>
          <ul style={listStyles}>
            <li><strong>Government Departments:</strong> Relevant departments for processing your service applications</li>
            <li><strong>Law Enforcement:</strong> When required by law or to protect public safety</li>
            <li><strong>Service Providers:</strong> Trusted third-party vendors who assist in portal operations (under strict confidentiality agreements)</li>
            <li><strong>Legal Authorities:</strong> In response to court orders, subpoenas, or legal processes</li>
          </ul>
          <p style={textStyles}>
            We do not sell, rent, or trade your personal information to third parties for marketing purposes.
          </p>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>5. Data Security</h2>
          <p style={textStyles}>
            We implement industry-standard security measures to protect your personal information:
          </p>
          <ul style={listStyles}>
            <li>Encryption of data in transit and at rest using TLS/SSL protocols</li>
            <li>Secure authentication mechanisms including OTP verification</li>
            <li>Regular security audits and vulnerability assessments</li>
            <li>Access controls and role-based permissions</li>
            <li>Secure data centers with physical and logical security controls</li>
            <li>Regular backup and disaster recovery procedures</li>
          </ul>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>6. Your Rights</h2>
          <p style={textStyles}>You have the following rights regarding your personal data:</p>
          <ul style={listStyles}>
            <li><strong>Right to Access:</strong> Request copies of your personal information</li>
            <li><strong>Right to Correction:</strong> Request correction of inaccurate or incomplete data</li>
            <li><strong>Right to Deletion:</strong> Request deletion of your data (subject to legal retention requirements)</li>
            <li><strong>Right to Portability:</strong> Request transfer of your data in a structured format</li>
            <li><strong>Right to Object:</strong> Object to processing of your data for certain purposes</li>
            <li><strong>Right to Withdraw Consent:</strong> Withdraw your consent at any time</li>
          </ul>
          <p style={textStyles}>
            To exercise these rights, please contact us at <strong>privacy@digitalgovernance.gov.in</strong>
          </p>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>7. Data Retention</h2>
          <p style={textStyles}>
            We retain your personal information for as long as necessary to fulfill the purposes outlined in this 
            policy, unless a longer retention period is required by law. Application records and documents are 
            retained according to government record-keeping requirements.
          </p>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>8. Children's Privacy</h2>
          <p style={textStyles}>
            Our services are not intended for individuals under the age of 18. We do not knowingly collect personal 
            information from children. If you believe we have collected information from a child, please contact us 
            immediately.
          </p>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>9. International Data Transfers</h2>
          <p style={textStyles}>
            Your information is stored and processed in India. We ensure that any international data transfers 
            comply with applicable data protection laws and regulations.
          </p>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>10. Changes to This Policy</h2>
          <p style={textStyles}>
            We may update this Privacy Policy from time to time. We will notify you of any material changes by 
            posting the new policy on this page and updating the "Last Updated" date. We encourage you to review 
            this policy periodically.
          </p>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>11. Contact Us</h2>
          <p style={textStyles}>
            If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, 
            please contact us:
          </p>
          <div style={{
            backgroundColor: theme.colors.background.paper,
            padding: theme.spacing.xl,
            borderRadius: theme.borderRadius.lg,
            border: `2px solid ${theme.colors.border.light}`,
            marginTop: theme.spacing.lg,
          }}>
            <p style={textStyles}><strong>Data Protection Officer</strong></p>
            <p style={textStyles}>Digital Governance Portal</p>
            <p style={textStyles}>Email: privacy@digitalgovernance.gov.in</p>
            <p style={textStyles}>Phone: 1800-XXX-XXXX (Toll-Free)</p>
            <p style={textStyles}>Address: Government Complex, New Delhi - 110001, India</p>
          </div>
        </section>

        <section style={{
          ...sectionStyles,
          backgroundColor: theme.colors.primary.main + '10',
          padding: theme.spacing.xl,
          borderRadius: theme.borderRadius.lg,
          borderLeft: `4px solid ${theme.colors.primary.main}`,
        }}>
          <p style={{
            ...textStyles,
            fontWeight: theme.typography.fontWeight.semibold,
            marginBottom: 0,
          }}>
            By continuing to use the Digital Governance Portal, you acknowledge that you have read, understood, 
            and agree to be bound by this Privacy Policy.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;

