import React from 'react';
import { useTheme } from '../theme/ThemeProvider';
import { useLanguage } from '../context/LanguageContext';
import { Header, Footer } from '../components/GovDesignSystem';
import { ScrollToTop } from '../components/ScrollToTop';

const Accessibility: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();

  const pageStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
  };

  const heroStyles: React.CSSProperties = {
    background: `linear-gradient(135deg, #D97706 0%, #F59E0B 100%)`,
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
    color: '#D97706',
    marginBottom: theme.spacing.lg,
    borderLeft: `4px solid #D97706`,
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

  const featureCardStyles: React.CSSProperties = {
    backgroundColor: theme.colors.background.paper,
    padding: theme.spacing.xl,
    borderRadius: theme.borderRadius.lg,
    border: `2px solid ${theme.colors.border.light}`,
    marginBottom: theme.spacing.lg,
  };

  return (
    <div style={pageStyles}>
      <Header />
      
      <section style={heroStyles}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ fontSize: '64px', marginBottom: theme.spacing.md }}>♿</div>
          <h1 style={{
            fontFamily: theme.typography.fontFamily.primary,
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            fontWeight: theme.typography.fontWeight.bold,
            marginBottom: theme.spacing.md,
            lineHeight: theme.typography.lineHeight.tight,
          }}>
            Accessibility Statement
          </h1>
          <p style={{
            fontFamily: theme.typography.fontFamily.primary,
            fontSize: theme.typography.fontSize.lg,
            opacity: 0.95,
          }}>
            We are committed to ensuring digital accessibility for people of all abilities
          </p>
        </div>
      </section>

      <main style={contentStyles}>
        <ScrollToTop />

        <section style={sectionStyles}>
          <h2 style={headingStyles}>Our Commitment</h2>
          <p style={textStyles}>
            The Digital Governance Portal is committed to ensuring that our website and services are accessible to 
            all citizens, including those with disabilities. We continuously work to improve the accessibility and 
            usability of our portal, adhering to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA standards.
          </p>
          <p style={textStyles}>
            We believe that everyone should have equal access to government services, regardless of their physical, 
            cognitive, or technical abilities.
          </p>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>Accessibility Features</h2>
          <p style={textStyles}>
            Our portal includes the following accessibility features:
          </p>

          <div style={featureCardStyles}>
            <h3 style={{
              ...headingStyles,
              fontSize: theme.typography.fontSize.xl,
              borderLeft: 'none',
              paddingLeft: 0,
              marginBottom: theme.spacing.md,
            }}>
              🔤 Keyboard Navigation
            </h3>
            <p style={textStyles}>
              Full keyboard accessibility for users who cannot use a mouse. Navigate through the portal using 
              Tab, Enter, Space, and Arrow keys.
            </p>
          </div>

          <div style={featureCardStyles}>
            <h3 style={{
              ...headingStyles,
              fontSize: theme.typography.fontSize.xl,
              borderLeft: 'none',
              paddingLeft: 0,
              marginBottom: theme.spacing.md,
            }}>
              📖 Screen Reader Support
            </h3>
            <p style={textStyles}>
              Compatible with popular screen readers including JAWS, NVDA, and VoiceOver. All images, buttons, 
              and form fields have appropriate labels and descriptions.
            </p>
          </div>

          <div style={featureCardStyles}>
            <h3 style={{
              ...headingStyles,
              fontSize: theme.typography.fontSize.xl,
              borderLeft: 'none',
              paddingLeft: 0,
              marginBottom: theme.spacing.md,
            }}>
              🎨 Color Contrast
            </h3>
            <p style={textStyles}>
              High contrast color schemes meeting WCAG AA standards, ensuring text is readable for users with 
              low vision or color blindness.
            </p>
          </div>

          <div style={featureCardStyles}>
            <h3 style={{
              ...headingStyles,
              fontSize: theme.typography.fontSize.xl,
              borderLeft: 'none',
              paddingLeft: 0,
              marginBottom: theme.spacing.md,
            }}>
              🔍 Text Resizing
            </h3>
            <p style={textStyles}>
              Text can be resized up to 200% without loss of content or functionality. Use your browser's zoom 
              feature (Ctrl + Plus/Minus on Windows, Command + Plus/Minus on Mac).
            </p>
          </div>

          <div style={featureCardStyles}>
            <h3 style={{
              ...headingStyles,
              fontSize: theme.typography.fontSize.xl,
              borderLeft: 'none',
              paddingLeft: 0,
              marginBottom: theme.spacing.md,
            }}>
              🌍 Multi-Language Support
            </h3>
            <p style={textStyles}>
              Content available in multiple Indian languages including English, Hindi, Marathi, and Tamil, 
              making government services accessible to diverse linguistic communities.
            </p>
          </div>

          <div style={featureCardStyles}>
            <h3 style={{
              ...headingStyles,
              fontSize: theme.typography.fontSize.xl,
              borderLeft: 'none',
              paddingLeft: 0,
              marginBottom: theme.spacing.md,
            }}>
              📱 Mobile Accessibility
            </h3>
            <p style={textStyles}>
              Fully responsive design that works across desktop, tablet, and mobile devices. Touch-friendly 
              interface with appropriately sized tap targets.
            </p>
          </div>

          <div style={featureCardStyles}>
            <h3 style={{
              ...headingStyles,
              fontSize: theme.typography.fontSize.xl,
              borderLeft: 'none',
              paddingLeft: 0,
              marginBottom: theme.spacing.md,
            }}>
              ⚡ Clear Navigation
            </h3>
            <p style={textStyles}>
              Consistent navigation structure, clear headings, and skip-to-content links help users quickly 
              find the information they need.
            </p>
          </div>

          <div style={featureCardStyles}>
            <h3 style={{
              ...headingStyles,
              fontSize: theme.typography.fontSize.xl,
              borderLeft: 'none',
              paddingLeft: 0,
              marginBottom: theme.spacing.md,
            }}>
              📄 Alternative Formats
            </h3>
            <p style={textStyles}>
              Important documents and forms are available in accessible PDF formats and can be provided in 
              alternative formats upon request.
            </p>
          </div>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>Standards Compliance</h2>
          <p style={textStyles}>
            The Digital Governance Portal strives to conform to the following accessibility standards:
          </p>
          <ul style={listStyles}>
            <li><strong>WCAG 2.1 Level AA:</strong> Web Content Accessibility Guidelines from W3C</li>
            <li><strong>Section 508:</strong> US Federal accessibility standards</li>
            <li><strong>GIGW Guidelines:</strong> Guidelines for Indian Government Websites</li>
            <li><strong>Rights of Persons with Disabilities Act, 2016:</strong> Indian accessibility legislation</li>
          </ul>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>Assistive Technologies</h2>
          <p style={textStyles}>
            Our portal is designed to be compatible with the following assistive technologies:
          </p>
          <ul style={listStyles}>
            <li>Screen readers (JAWS, NVDA, VoiceOver, TalkBack)</li>
            <li>Screen magnification software</li>
            <li>Speech recognition software</li>
            <li>Alternative input devices</li>
            <li>Browser extensions for accessibility</li>
          </ul>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>Keyboard Shortcuts</h2>
          <p style={textStyles}>
            Use the following keyboard shortcuts to navigate the portal more efficiently:
          </p>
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
                    Key
                  </th>
                  <th style={{
                    ...textStyles,
                    fontWeight: theme.typography.fontWeight.bold,
                    textAlign: 'left',
                    padding: theme.spacing.md,
                    borderBottom: `2px solid ${theme.colors.border.default}`,
                  }}>
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ ...textStyles, padding: theme.spacing.md }}>Tab</td>
                  <td style={{ ...textStyles, padding: theme.spacing.md }}>Move to next interactive element</td>
                </tr>
                <tr>
                  <td style={{ ...textStyles, padding: theme.spacing.md }}>Shift + Tab</td>
                  <td style={{ ...textStyles, padding: theme.spacing.md }}>Move to previous interactive element</td>
                </tr>
                <tr>
                  <td style={{ ...textStyles, padding: theme.spacing.md }}>Enter / Space</td>
                  <td style={{ ...textStyles, padding: theme.spacing.md }}>Activate buttons and links</td>
                </tr>
                <tr>
                  <td style={{ ...textStyles, padding: theme.spacing.md }}>Arrow Keys</td>
                  <td style={{ ...textStyles, padding: theme.spacing.md }}>Navigate within menus and dropdowns</td>
                </tr>
                <tr>
                  <td style={{ ...textStyles, padding: theme.spacing.md }}>Esc</td>
                  <td style={{ ...textStyles, padding: theme.spacing.md }}>Close dialogs and modals</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>Known Limitations</h2>
          <p style={textStyles}>
            While we strive for full accessibility, we acknowledge the following limitations that we are 
            actively working to address:
          </p>
          <ul style={listStyles}>
            <li>Some older PDF documents may not be fully screen-reader accessible</li>
            <li>Third-party embedded content may not meet all accessibility standards</li>
            <li>Complex data visualizations may require alternative text descriptions</li>
          </ul>
          <p style={textStyles}>
            We are committed to resolving these issues and welcome your feedback to help us improve.
          </p>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>Continuous Improvement</h2>
          <p style={textStyles}>
            We regularly conduct accessibility audits and user testing with people with disabilities to 
            identify and fix accessibility issues. Our development team receives ongoing training on 
            accessibility best practices.
          </p>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>Feedback and Support</h2>
          <p style={textStyles}>
            We welcome your feedback on the accessibility of the Digital Governance Portal. If you encounter 
            any accessibility barriers or have suggestions for improvement, please contact us:
          </p>
          <div style={{
            backgroundColor: theme.colors.background.paper,
            padding: theme.spacing.xl,
            borderRadius: theme.borderRadius.lg,
            border: `2px solid ${theme.colors.border.light}`,
            marginTop: theme.spacing.lg,
          }}>
            <p style={textStyles}><strong>Accessibility Coordinator</strong></p>
            <p style={textStyles}>Digital Governance Portal</p>
            <p style={textStyles}>Email: accessibility@digitalgovernance.gov.in</p>
            <p style={textStyles}>Phone: 1800-XXX-XXXX (Toll-Free)</p>
            <p style={textStyles}>TTY: 1800-YYY-YYYY (For hearing impaired)</p>
          </div>
          <p style={{...textStyles, marginTop: theme.spacing.lg}}>
            We aim to respond to accessibility feedback within 5 business days.
          </p>
        </section>

        <section style={sectionStyles}>
          <h2 style={headingStyles}>Alternative Access Methods</h2>
          <p style={textStyles}>
            If you are unable to access the portal due to accessibility barriers, alternative methods are available:
          </p>
          <ul style={listStyles}>
            <li><strong>Phone Support:</strong> Call our helpline for assistance with applications and services</li>
            <li><strong>In-Person Help:</strong> Visit any government service center for personalized assistance</li>
            <li><strong>Paper Forms:</strong> Request paper forms to be mailed to your address</li>
            <li><strong>Assisted Access:</strong> Arrange for a staff member to help you complete applications</li>
          </ul>
        </section>

        <section style={{
          ...sectionStyles,
          backgroundColor: '#F59E0B10',
          padding: theme.spacing.xl,
          borderRadius: theme.borderRadius.lg,
          borderLeft: `4px solid #F59E0B`,
        }}>
          <p style={{
            ...textStyles,
            fontWeight: theme.typography.fontWeight.semibold,
            marginBottom: 0,
          }}>
            This accessibility statement was last reviewed and updated on January 19, 2026. We are committed to 
            maintaining and improving the accessibility of our portal for all users.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Accessibility;

