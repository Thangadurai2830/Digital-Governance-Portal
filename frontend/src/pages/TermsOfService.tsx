import React from 'react';
import { useTheme } from '../theme/ThemeProvider';
import { useLanguage } from '../context/LanguageContext';
import { Header, Footer } from '../components/GovDesignSystem';
import { ScrollToTop } from '../components/ScrollToTop';

const TermsOfService: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();

  const pageStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
  };

  const heroStyles: React.CSSProperties = {
    background: `linear-gradient(135deg, ${theme.colors.secondary.dark} 0%, ${theme.colors.secondary.main} 100%)`,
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
    color: theme.colors.secondary.main,
    marginBottom: theme.spacing.lg,
    borderLeft: `4px solid ${theme.colors.secondary.main}`,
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
            Terms of Service
          </h1>
          <p style={{
            fontFamily: theme.typography.fontFamily.primary,
            fontSize: theme.typography.fontSize.lg,
            opacity: 0.95,
          }}>
            Please read these terms carefully before using the Digital Governance Portal
          </p>
          <p style={{
            fontFamily: theme.typography.fontFamily.primary,
            fontSize: theme.typography.fontSize.sm,
            marginTop: theme.spacing.md,
            opacity: 0.9,
          }}>
            Effective Date: January 19, 2026
          </p>
        </div>
      </section>

      <main style={contentStyles}>
        <ScrollToTop />

        <section style={sectionStyles}>
          <h2 style={headingStyles}>1. Acceptance of Terms</h2>
          <p style={textStyles}>
            By accessing and using the Digital Governance Portal ("Portal"), you accept and agree to be bound by 
            these Terms of Service ("Terms"). If you do not agree to these Terms, please do not use the Portal.
          </p>
          <p style={textStyles}>
            These Terms constitute a legally binding agreement between you and the Government of India regarding 
            your use of the Portal and its services.
          </p>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>2. Eligibility</h2>
          <p style={textStyles}>
            To use this Portal, you must:
          </p>
          <ul style={listStyles}>
            <li>Be at least 18 years of age or have parental/guardian consent</li>
            <li>Be a citizen or legal resident of India</li>
            <li>Have a valid Aadhaar number or other government-issued identification</li>
            <li>Provide accurate and complete information during registration</li>
            <li>Maintain the security and confidentiality of your account credentials</li>
          </ul>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>3. User Account and Registration</h2>
          <p style={textStyles}>
            <strong>3.1 Account Creation:</strong> To access most services, you must create an account by providing 
            accurate, current, and complete information.
          </p>
          <p style={textStyles}>
            <strong>3.2 Account Security:</strong> You are responsible for maintaining the confidentiality of your 
            password and account. You agree to notify us immediately of any unauthorized use of your account.
          </p>
          <p style={textStyles}>
            <strong>3.3 Account Termination:</strong> We reserve the right to suspend or terminate your account if 
            you violate these Terms or engage in fraudulent activities.
          </p>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>4. Permitted Use</h2>
          <p style={textStyles}>You agree to use the Portal only for lawful purposes and in accordance with these Terms. You agree NOT to:</p>
          <ul style={listStyles}>
            <li>Use the Portal for any fraudulent or unlawful purpose</li>
            <li>Impersonate another person or entity</li>
            <li>Upload false, misleading, or fraudulent documents</li>
            <li>Attempt to gain unauthorized access to any part of the Portal</li>
            <li>Transmit viruses, malware, or any other malicious code</li>
            <li>Interfere with or disrupt the Portal's servers or networks</li>
            <li>Use automated scripts, bots, or scrapers without permission</li>
            <li>Violate any applicable laws or regulations</li>
          </ul>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>5. Services Provided</h2>
          <p style={textStyles}>
            The Portal provides access to various government services including but not limited to:
          </p>
          <ul style={listStyles}>
            <li>Application for licenses, permits, and registrations</li>
            <li>Document upload and verification</li>
            <li>Application status tracking</li>
            <li>Online payment for government fees</li>
            <li>Communication with government departments</li>
            <li>Access to approved certificates and documents</li>
          </ul>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>6. Document Submission and Verification</h2>
          <p style={textStyles}>
            <strong>6.1 Authenticity:</strong> All documents uploaded to the Portal must be genuine, accurate, and 
            legally valid. Submission of false or forged documents is a criminal offense.
          </p>
          <p style={textStyles}>
            <strong>6.2 Format Requirements:</strong> Documents must be submitted in the formats specified (PDF, JPEG, PNG) 
            and meet size and quality requirements.
          </p>
          <p style={textStyles}>
            <strong>6.3 Verification:</strong> All submitted documents are subject to verification by relevant government 
            authorities. We reserve the right to reject applications with invalid or suspicious documents.
          </p>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>7. Fees and Payments</h2>
          <p style={textStyles}>
            <strong>7.1 Service Fees:</strong> Certain services require payment of prescribed government fees. All fees 
            are non-refundable unless the application is rejected due to portal error.
          </p>
          <p style={textStyles}>
            <strong>7.2 Payment Methods:</strong> Payments can be made through approved payment gateways including 
            credit/debit cards, UPI, and net banking.
          </p>
          <p style={textStyles}>
            <strong>7.3 Transaction Security:</strong> All payment transactions are processed through secure, encrypted 
            channels. We do not store your complete payment information.
          </p>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>8. Intellectual Property Rights</h2>
          <p style={textStyles}>
            All content on the Portal, including text, graphics, logos, icons, images, and software, is the property 
            of the Government of India or its licensors and is protected by intellectual property laws.
          </p>
          <p style={textStyles}>
            You may not reproduce, distribute, modify, or create derivative works from any Portal content without 
            explicit written permission.
          </p>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>9. Privacy and Data Protection</h2>
          <p style={textStyles}>
            Your use of the Portal is also governed by our Privacy Policy. We collect, use, and protect your personal 
            information in accordance with applicable data protection laws. Please review our Privacy Policy to understand 
            our data practices.
          </p>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>10. Service Level and Availability</h2>
          <p style={textStyles}>
            <strong>10.1 Best Efforts:</strong> We strive to maintain the Portal's availability 24/7, but we do not 
            guarantee uninterrupted access.
          </p>
          <p style={textStyles}>
            <strong>10.2 Maintenance:</strong> The Portal may be temporarily unavailable due to scheduled maintenance, 
            updates, or technical issues.
          </p>
          <p style={textStyles}>
            <strong>10.3 No Warranty:</strong> The Portal is provided "as is" without warranties of any kind, express 
            or implied.
          </p>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>11. Limitation of Liability</h2>
          <p style={textStyles}>
            To the maximum extent permitted by law, the Government of India and the Portal operators shall not be 
            liable for:
          </p>
          <ul style={listStyles}>
            <li>Any indirect, incidental, special, or consequential damages</li>
            <li>Loss of data, profits, or business opportunities</li>
            <li>Damages arising from delays in application processing</li>
            <li>Technical issues or system failures beyond our control</li>
            <li>Actions or omissions of third-party service providers</li>
          </ul>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>12. Indemnification</h2>
          <p style={textStyles}>
            You agree to indemnify and hold harmless the Government of India, its departments, and Portal operators 
            from any claims, damages, losses, or expenses arising from:
          </p>
          <ul style={listStyles}>
            <li>Your violation of these Terms</li>
            <li>Your violation of any applicable laws or regulations</li>
            <li>Submission of false or fraudulent information</li>
            <li>Unauthorized use of your account by third parties</li>
          </ul>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>13. Dispute Resolution</h2>
          <p style={textStyles}>
            <strong>13.1 Governing Law:</strong> These Terms are governed by the laws of India.
          </p>
          <p style={textStyles}>
            <strong>13.2 Jurisdiction:</strong> Any disputes arising from these Terms or your use of the Portal shall 
            be subject to the exclusive jurisdiction of courts in New Delhi, India.
          </p>
          <p style={textStyles}>
            <strong>13.3 Grievance Redressal:</strong> For complaints or grievances, please use our Grievance Redressal 
            mechanism before pursuing legal action.
          </p>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>14. Modifications to Terms</h2>
          <p style={textStyles}>
            We reserve the right to modify these Terms at any time. Material changes will be notified through the Portal 
            or via email. Your continued use of the Portal after such modifications constitutes acceptance of the updated Terms.
          </p>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>15. Termination</h2>
          <p style={textStyles}>
            We may terminate or suspend your access to the Portal immediately, without prior notice, for any breach of 
            these Terms or for any other reason deemed appropriate.
          </p>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>16. Severability</h2>
          <p style={textStyles}>
            If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions shall 
            continue in full force and effect.
          </p>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>17. Contact Information</h2>
          <p style={textStyles}>
            For questions, concerns, or support regarding these Terms:
          </p>
          <div style={{
            backgroundColor: theme.colors.background.paper,
            padding: theme.spacing.xl,
            borderRadius: theme.borderRadius.lg,
            border: `2px solid ${theme.colors.border.light}`,
            marginTop: theme.spacing.lg,
          }}>
            <p style={textStyles}><strong>Digital Governance Portal Support</strong></p>
            <p style={textStyles}>Email: support@digitalgovernance.gov.in</p>
            <p style={textStyles}>Helpline: 1800-XXX-XXXX (Toll-Free)</p>
            <p style={textStyles}>Hours: Monday - Friday, 9:00 AM - 6:00 PM IST</p>
          </div>
        </section>

        <section style={{
          ...sectionStyles,
          backgroundColor: theme.colors.secondary.main + '10',
          padding: theme.spacing.xl,
          borderRadius: theme.borderRadius.lg,
          borderLeft: `4px solid ${theme.colors.secondary.main}`,
        }}>
          <p style={{
            ...textStyles,
            fontWeight: theme.typography.fontWeight.semibold,
            marginBottom: 0,
          }}>
            By using the Digital Governance Portal, you acknowledge that you have read, understood, and agree to be 
            bound by these Terms of Service.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default TermsOfService;

