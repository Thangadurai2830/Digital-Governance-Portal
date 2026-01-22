import React, { useState } from 'react';
import { useTheme } from '../theme/ThemeProvider';
import { useLanguage } from '../context/LanguageContext';
import { Header, Footer, InputField, PrimaryButton, SelectDropdown, AlertBanner } from '../components/GovDesignSystem';
import { ScrollToTop } from '../components/ScrollToTop';
import { useAuth } from '../context/AuthContext';

const GrievanceRedressal: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    name: user?.profile?.firstName + ' ' + user?.profile?.lastName || '',
    email: user?.email || '',
    phone: user?.profile?.phone || '',
    category: '',
    subject: '',
    description: '',
    applicationId: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.name || !formData.email || !formData.category || !formData.subject || !formData.description) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      // TODO: Implement API call to submit grievance
      // const response = await fetch('/api/grievances', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData),
      // });

      // Simulate successful submission
      setSubmitted(true);
      setFormData({
        name: user?.profile?.firstName + ' ' + user?.profile?.lastName || '',
        email: user?.email || '',
        phone: user?.profile?.phone || '',
        category: '',
        subject: '',
        description: '',
        applicationId: '',
      });
    } catch (err) {
      setError('Failed to submit grievance. Please try again.');
    }
  };

  const pageStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
  };

  const heroStyles: React.CSSProperties = {
    background: `linear-gradient(135deg, #DC2626 0%, #991B1B 100%)`,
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
    color: '#DC2626',
    marginBottom: theme.spacing.lg,
    borderLeft: `4px solid #DC2626`,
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

  const formSectionStyles: React.CSSProperties = {
    backgroundColor: theme.colors.background.paper,
    padding: theme.spacing['2xl'],
    borderRadius: theme.borderRadius.xl,
    boxShadow: theme.shadows.lg,
    border: `2px solid ${theme.colors.border.light}`,
  };

  const categoryOptions = [
    { value: '', label: 'Select a category' },
    { value: 'application_delay', label: 'Application Processing Delay' },
    { value: 'document_issue', label: 'Document Verification Issue' },
    { value: 'payment_problem', label: 'Payment Problem' },
    { value: 'technical_issue', label: 'Technical/Portal Issue' },
    { value: 'staff_behavior', label: 'Staff Behavior/Misconduct' },
    { value: 'service_quality', label: 'Service Quality' },
    { value: 'information_request', label: 'Information Request' },
    { value: 'other', label: 'Other' },
  ];

  return (
    <div style={pageStyles}>
      <Header />
      
      <section style={heroStyles}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ fontSize: '64px', marginBottom: theme.spacing.md }}>📢</div>
          <h1 style={{
            fontFamily: theme.typography.fontFamily.primary,
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            fontWeight: theme.typography.fontWeight.bold,
            marginBottom: theme.spacing.md,
            lineHeight: theme.typography.lineHeight.tight,
          }}>
            Grievance Redressal
          </h1>
          <p style={{
            fontFamily: theme.typography.fontFamily.primary,
            fontSize: theme.typography.fontSize.lg,
            opacity: 0.95,
          }}>
            Your voice matters. Submit your complaints, suggestions, and feedback
          </p>
        </div>
      </section>

      <main style={contentStyles}>
        <ScrollToTop />

        {submitted && (
          <AlertBanner
            type="success"
            message="Your grievance has been successfully submitted. You will receive a confirmation email with your grievance tracking number."
            style={{ marginBottom: theme.spacing.xl }}
          />
        )}

        <section style={sectionStyles}>
          <h2 style={headingStyles}>About Grievance Redressal</h2>
          <p style={textStyles}>
            The Digital Governance Portal is committed to providing transparent, efficient, and citizen-centric 
            services. Our Grievance Redressal System allows you to register complaints, provide feedback, and 
            seek resolution for issues related to government services.
          </p>
          <p style={textStyles}>
            We take all grievances seriously and aim to resolve them in a timely and fair manner. Your feedback 
            helps us improve our services and serve you better.
          </p>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>Submit a Grievance</h2>
          <div style={formSectionStyles}>
            <form onSubmit={handleSubmit}>
              {error && (
                <AlertBanner type="error" message={error} style={{ marginBottom: theme.spacing.lg }} />
              )}

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: theme.spacing.lg, marginBottom: theme.spacing.lg }}>
                <InputField
                  label="Full Name *"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your full name"
                  required
                  fullWidth
                />
                <InputField
                  label="Email Address *"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your.email@example.com"
                  required
                  fullWidth
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: theme.spacing.lg, marginBottom: theme.spacing.lg }}>
                <InputField
                  label="Phone Number"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="10-digit mobile number"
                  fullWidth
                />
                <InputField
                  label="Application ID (if applicable)"
                  value={formData.applicationId}
                  onChange={(e) => setFormData({ ...formData, applicationId: e.target.value })}
                  placeholder="APP-XXXX-XXXX"
                  fullWidth
                />
              </div>

              <div style={{ marginBottom: theme.spacing.lg }}>
                <SelectDropdown
                  label="Grievance Category *"
                  options={categoryOptions}
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  required
                  fullWidth
                />
              </div>

              <div style={{ marginBottom: theme.spacing.lg }}>
                <InputField
                  label="Subject *"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Brief subject of your grievance"
                  required
                  fullWidth
                />
              </div>

              <div style={{ marginBottom: theme.spacing.xl }}>
                <label style={{
                  display: 'block',
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.sm,
                  fontWeight: theme.typography.fontWeight.semibold,
                  color: theme.colors.text.primary,
                  marginBottom: theme.spacing.sm,
                }}>
                  Detailed Description *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Please provide detailed information about your grievance..."
                  rows={8}
                  required
                  style={{
                    width: '100%',
                    padding: theme.spacing.md,
                    fontFamily: theme.typography.fontFamily.primary,
                    fontSize: theme.typography.fontSize.base,
                    color: theme.colors.text.primary,
                    backgroundColor: theme.colors.background.default,
                    border: `1px solid ${theme.colors.border.default}`,
                    borderRadius: theme.borderRadius.md,
                    resize: 'vertical',
                    minHeight: '150px',
                  }}
                />
                <p style={{
                  ...textStyles,
                  fontSize: theme.typography.fontSize.sm,
                  color: theme.colors.text.secondary,
                  marginTop: theme.spacing.sm,
                  marginBottom: 0,
                }}>
                  Please provide as much detail as possible to help us understand and resolve your issue.
                </p>
              </div>

              <PrimaryButton type="submit" size="lg" fullWidth>
                Submit Grievance
              </PrimaryButton>
            </form>
          </div>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>What to Expect</h2>
          <div style={{
            backgroundColor: theme.colors.background.paper,
            padding: theme.spacing.xl,
            borderRadius: theme.borderRadius.lg,
            border: `2px solid ${theme.colors.border.light}`,
          }}>
            <ul style={listStyles}>
              <li><strong>Acknowledgment:</strong> You will receive an email confirmation with a unique grievance tracking number within 24 hours</li>
              <li><strong>Assignment:</strong> Your grievance will be assigned to the relevant department within 2 working days</li>
              <li><strong>Investigation:</strong> The concerned department will investigate and work on resolving your issue</li>
              <li><strong>Resolution:</strong> Most grievances are resolved within 15 working days</li>
              <li><strong>Updates:</strong> You will receive regular email updates on the status of your grievance</li>
              <li><strong>Escalation:</strong> If not resolved within the stipulated time, your grievance will be automatically escalated</li>
            </ul>
          </div>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>Track Your Grievance</h2>
          <p style={textStyles}>
            Once you submit a grievance, you can track its status using your grievance tracking number. Log in to 
            your dashboard and visit the "My Grievances" section to view the current status and any updates.
          </p>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>Grievance Resolution Timeframes</h2>
          <div style={{
            backgroundColor: theme.colors.background.paper,
            padding: theme.spacing.xl,
            borderRadius: theme.borderRadius.lg,
            border: `2px solid ${theme.colors.border.light}`,
          }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th style={{
                    ...textStyles,
                    fontWeight: theme.typography.fontWeight.bold,
                    textAlign: 'left',
                    padding: theme.spacing.md,
                    borderBottom: `2px solid ${theme.colors.border.default}`,
                  }}>
                    Priority
                  </th>
                  <th style={{
                    ...textStyles,
                    fontWeight: theme.typography.fontWeight.bold,
                    textAlign: 'left',
                    padding: theme.spacing.md,
                    borderBottom: `2px solid ${theme.colors.border.default}`,
                  }}>
                    Type
                  </th>
                  <th style={{
                    ...textStyles,
                    fontWeight: theme.typography.fontWeight.bold,
                    textAlign: 'left',
                    padding: theme.spacing.md,
                    borderBottom: `2px solid ${theme.colors.border.default}`,
                  }}>
                    Resolution Time
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...textStyles, padding: theme.spacing.md, color: '#DC2626', fontWeight: theme.typography.fontWeight.bold }}>High</td>
                  <td style={{ ...textStyles, padding: theme.spacing.md }}>Payment issues, service denial</td>
                  <td style={{ ...textStyles, padding: theme.spacing.md }}>3-5 working days</td>
                </tr>
                <tr>
                  <td style={{ ...textStyles, padding: theme.spacing.md, color: '#F59E0B', fontWeight: theme.typography.fontWeight.bold }}>Medium</td>
                  <td style={{ ...textStyles, padding: theme.spacing.md }}>Processing delays, document issues</td>
                  <td style={{ ...textStyles, padding: theme.spacing.md }}>7-15 working days</td>
                </tr>
                <tr>
                  <td style={{ ...textStyles, padding: theme.spacing.md, color: '#10B981', fontWeight: theme.typography.fontWeight.bold }}>Normal</td>
                  <td style={{ ...textStyles, padding: theme.spacing.md }}>General feedback, suggestions</td>
                  <td style={{ ...textStyles, padding: theme.spacing.md }}>15-30 working days</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>Escalation Process</h2>
          <p style={textStyles}>
            If you are not satisfied with the resolution of your grievance, you can escalate it:
          </p>
          <ul style={listStyles}>
            <li><strong>Level 1:</strong> Department Officer (Automatic after 15 days)</li>
            <li><strong>Level 2:</strong> Senior Officer/Department Head (After 30 days or on request)</li>
            <li><strong>Level 3:</strong> Appellate Authority (After 45 days or on appeal)</li>
          </ul>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>Alternative Channels</h2>
          <p style={textStyles}>
            In addition to this online portal, you can also submit grievances through:
          </p>
          <ul style={listStyles}>
            <li><strong>Phone:</strong> Call our helpline at 1800-XXX-XXXX (Toll-Free)</li>
            <li><strong>Email:</strong> grievance@digitalgovernance.gov.in</li>
            <li><strong>In-Person:</strong> Visit any government service center</li>
            <li><strong>Postal Mail:</strong> Write to the Grievance Redressal Officer at the address below</li>
          </ul>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>Contact Information</h2>
          <div style={{
            backgroundColor: theme.colors.background.paper,
            padding: theme.spacing.xl,
            borderRadius: theme.borderRadius.lg,
            border: `2px solid ${theme.colors.border.light}`,
          }}>
            <p style={textStyles}><strong>Grievance Redressal Officer</strong></p>
            <p style={textStyles}>Digital Governance Portal</p>
            <p style={textStyles}>Email: grievance@digitalgovernance.gov.in</p>
            <p style={textStyles}>Phone: 1800-XXX-XXXX (Toll-Free)</p>
            <p style={textStyles}>Hours: Monday - Friday, 9:00 AM - 6:00 PM IST</p>
            <p style={textStyles}>Address: Government Complex, New Delhi - 110001, India</p>
          </div>
        </section>

        <section style={{
          ...sectionStyles,
          backgroundColor: '#DC262610',
          padding: theme.spacing.xl,
          borderRadius: theme.borderRadius.lg,
          borderLeft: `4px solid #DC2626`,
        }}>
          <p style={{
            ...textStyles,
            fontWeight: theme.typography.fontWeight.semibold,
            marginBottom: 0,
          }}>
            <strong>Important:</strong> False or frivolous complaints may result in action being taken against the 
            complainant. Please ensure that your grievance is genuine and based on factual information.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default GrievanceRedressal;

