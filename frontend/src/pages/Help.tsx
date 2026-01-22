import React, { useState } from 'react';
import { useTheme } from '../theme/ThemeProvider';
import { useLanguage } from '../context/LanguageContext';
import { Header, Footer, InputField, SelectDropdown } from '../components/GovDesignSystem';
import { ScrollToTop } from '../components/ScrollToTop';

interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

const Help: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);

  const faqs: FAQ[] = [
    {
      id: '1',
      category: 'getting-started',
      question: 'How do I create an account?',
      answer: 'Click on "Register" in the top navigation. Fill in your personal details including Aadhaar number, email, and phone. Verify your email through OTP, and your account will be created.',
    },
    {
      id: '2',
      category: 'getting-started',
      question: 'What documents do I need to register?',
      answer: 'You need a valid Aadhaar number for registration. Additional documents may be required when applying for specific services.',
    },
    {
      id: '3',
      category: 'applications',
      question: 'How do I apply for a service?',
      answer: 'Browse the Services Catalog, select your desired service, click "Apply Now", fill out the application form with required information, upload necessary documents, and submit. You will receive a confirmation with your application ID.',
    },
    {
      id: '4',
      category: 'applications',
      question: 'How long does application processing take?',
      answer: 'Processing time varies by service. Each service page displays the estimated processing time. You can track your application status in real-time from the Dashboard.',
    },
    {
      id: '5',
      category: 'applications',
      question: 'Can I save my application as a draft?',
      answer: 'Yes! Your application is automatically saved as a draft while you fill it out. You can close the browser and return later to complete it.',
    },
    {
      id: '6',
      category: 'tracking',
      question: 'How do I track my application?',
      answer: 'Go to Dashboard or Applications page. Click on any application to view detailed tracking information including timeline, status updates, and required actions.',
    },
    {
      id: '7',
      category: 'tracking',
      question: 'What do different status mean?',
      answer: 'Draft: Application saved but not submitted. Submitted: Application received. In Review: Being reviewed by officers. Approved: Application approved. Rejected: Application rejected with reason provided.',
    },
    {
      id: '8',
      category: 'documents',
      question: 'What document formats are accepted?',
      answer: 'We accept PDF, JPG, JPEG, and PNG formats. Maximum file size is 10MB per document. Ensure documents are clear and readable.',
    },
    {
      id: '9',
      category: 'documents',
      question: 'How do I upload documents?',
      answer: 'During application submission, click "Upload Document", select the file from your device, and add a description. Documents are automatically verified using OCR technology.',
    },
    {
      id: '10',
      category: 'documents',
      question: 'Can I view my uploaded documents?',
      answer: 'Yes! Go to the Documents page from the Dashboard. You can view, download, and manage all your uploaded documents there.',
    },
    {
      id: '11',
      category: 'payment',
      question: 'How do I make a payment?',
      answer: 'After submitting your application, you will be redirected to the payment page. Choose your preferred payment method (UPI, Card, Net Banking) and complete the transaction.',
    },
    {
      id: '12',
      category: 'payment',
      question: 'Is online payment secure?',
      answer: 'Yes! We use industry-standard encryption and secure payment gateways. Your financial information is never stored on our servers.',
    },
    {
      id: '13',
      category: 'payment',
      question: 'Can I get a payment receipt?',
      answer: 'Yes! Payment receipts are automatically generated and available for download in your application details page.',
    },
    {
      id: '14',
      category: 'account',
      question: 'How do I reset my password?',
      answer: 'Click "Forgot Password" on the login page, enter your registered email, and follow the instructions sent to your email.',
    },
    {
      id: '15',
      category: 'account',
      question: 'How do I update my profile?',
      answer: 'Go to Dashboard, click on your profile section, and update your personal information. Some fields like Aadhaar number cannot be changed for security reasons.',
    },
    {
      id: '16',
      category: 'technical',
      question: 'Which browsers are supported?',
      answer: 'We support the latest versions of Chrome, Firefox, Safari, and Edge. For best experience, use Chrome or Firefox.',
    },
    {
      id: '17',
      category: 'technical',
      question: 'Is there a mobile app?',
      answer: 'Currently, we offer a mobile-responsive website. You can access all features through your mobile browser. A dedicated mobile app is under development.',
    },
    {
      id: '18',
      category: 'technical',
      question: 'What if I encounter an error?',
      answer: 'Take a screenshot of the error, note the error message, and contact our support team through the Contact Us page. Include your application ID if relevant.',
    },
  ];

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'getting-started', label: 'Getting Started' },
    { value: 'applications', label: 'Applications' },
    { value: 'tracking', label: 'Tracking' },
    { value: 'documents', label: 'Documents' },
    { value: 'payment', label: 'Payment' },
    { value: 'account', label: 'Account' },
    { value: 'technical', label: 'Technical' },
  ];

  const filteredFAQs = faqs.filter((faq) => {
    const matchesSearch =
      searchQuery === '' ||
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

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
    background: `linear-gradient(135deg, ${theme.colors.secondary.main} 0%, ${theme.colors.secondary.dark} 100%)`,
    color: theme.colors.text.inverse,
    padding: `${theme.spacing['3xl']} ${theme.spacing.xl}`,
    textAlign: 'center',
    marginBottom: theme.spacing['2xl'],
    borderRadius: theme.borderRadius.lg,
    boxShadow: theme.shadows['2xl'],
  };

  const sectionStyles: React.CSSProperties = {
    backgroundColor: theme.colors.background.default,
    padding: theme.spacing['2xl'],
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.xl,
    boxShadow: theme.shadows.md,
  };

  const quickLinksGridStyles: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
  };

  const quickLinkCardStyles: React.CSSProperties = {
    backgroundColor: theme.colors.background.default,
    padding: theme.spacing.xl,
    borderRadius: theme.borderRadius.lg,
    border: `2px solid ${theme.colors.border.light}`,
    textAlign: 'center',
    transition: theme.transitions.normal,
    cursor: 'pointer',
  };

  const faqItemStyles: React.CSSProperties = {
    backgroundColor: theme.colors.background.default,
    border: `1px solid ${theme.colors.border.default}`,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    overflow: 'hidden',
    transition: theme.transitions.fast,
  };

  return (
    <div style={containerStyles}>
      <Header />
      <main style={mainStyles}>
        <div style={contentContainerStyles}>
          {/* Hero Section */}
          <div style={heroStyles}>
            <div style={{ fontSize: '64px', marginBottom: theme.spacing.md }}>❓</div>
            <h1
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize['4xl'],
                fontWeight: theme.typography.fontWeight.bold,
                marginBottom: theme.spacing.md,
                textShadow: '0 2px 4px rgba(0,0,0,0.2)',
              }}
            >
              Help & Support Center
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
              Find answers to common questions and get the help you need
            </p>
          </div>

          {/* Quick Links */}
          <div style={quickLinksGridStyles}>
            <div
              style={quickLinkCardStyles}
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
              onClick={() => setSelectedCategory('getting-started')}
            >
              <div style={{ fontSize: '48px', marginBottom: theme.spacing.md }}>🚀</div>
              <h3
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.lg,
                  fontWeight: theme.typography.fontWeight.semibold,
                  color: theme.colors.text.primary,
                  marginBottom: theme.spacing.sm,
                }}
              >
                Getting Started
              </h3>
              <p
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.sm,
                  color: theme.colors.text.secondary,
                }}
              >
                Learn how to create account and get started
              </p>
            </div>

            <div
              style={quickLinkCardStyles}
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
              onClick={() => setSelectedCategory('applications')}
            >
              <div style={{ fontSize: '48px', marginBottom: theme.spacing.md }}>📝</div>
              <h3
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.lg,
                  fontWeight: theme.typography.fontWeight.semibold,
                  color: theme.colors.text.primary,
                  marginBottom: theme.spacing.sm,
                }}
              >
                Applications
              </h3>
              <p
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.sm,
                  color: theme.colors.text.secondary,
                }}
              >
                Help with applying for services
              </p>
            </div>

            <div
              style={quickLinkCardStyles}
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
              onClick={() => setSelectedCategory('tracking')}
            >
              <div style={{ fontSize: '48px', marginBottom: theme.spacing.md }}>📍</div>
              <h3
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.lg,
                  fontWeight: theme.typography.fontWeight.semibold,
                  color: theme.colors.text.primary,
                  marginBottom: theme.spacing.sm,
                }}
              >
                Tracking
              </h3>
              <p
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.sm,
                  color: theme.colors.text.secondary,
                }}
              >
                Track your application status
              </p>
            </div>

            <div
              style={quickLinkCardStyles}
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
              onClick={() => setSelectedCategory('payment')}
            >
              <div style={{ fontSize: '48px', marginBottom: theme.spacing.md }}>💳</div>
              <h3
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.lg,
                  fontWeight: theme.typography.fontWeight.semibold,
                  color: theme.colors.text.primary,
                  marginBottom: theme.spacing.sm,
                }}
              >
                Payment
              </h3>
              <p
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.sm,
                  color: theme.colors.text.secondary,
                }}
              >
                Payment methods and issues
              </p>
            </div>
          </div>

          {/* Search and Filter */}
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
              🔍 Search FAQs
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: theme.spacing.lg, marginBottom: theme.spacing.xl }}>
              <InputField
                placeholder="Search for answers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                fullWidth
              />
              <SelectDropdown
                options={categories}
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                fullWidth
              />
            </div>

            <div
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.sm,
                color: theme.colors.text.secondary,
                marginBottom: theme.spacing.lg,
              }}
            >
              Showing {filteredFAQs.length} result{filteredFAQs.length !== 1 ? 's' : ''}
            </div>

            {/* FAQs List */}
            {filteredFAQs.map((faq) => (
              <div key={faq.id} style={faqItemStyles}>
                <div
                  style={{
                    padding: theme.spacing.lg,
                    cursor: 'pointer',
                    backgroundColor:
                      expandedFAQ === faq.id ? theme.colors.primary.light + '20' : 'transparent',
                  }}
                  onClick={() => setExpandedFAQ(expandedFAQ === faq.id ? null : faq.id)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3
                      style={{
                        fontFamily: theme.typography.fontFamily.primary,
                        fontSize: theme.typography.fontSize.base,
                        fontWeight: theme.typography.fontWeight.semibold,
                        color: theme.colors.text.primary,
                        margin: 0,
                      }}
                    >
                      {faq.question}
                    </h3>
                    <span style={{ fontSize: '20px', color: theme.colors.primary.main }}>
                      {expandedFAQ === faq.id ? '▼' : '▶'}
                    </span>
                  </div>
                </div>
                {expandedFAQ === faq.id && (
                  <div
                    style={{
                      padding: theme.spacing.lg,
                      paddingTop: 0,
                      fontFamily: theme.typography.fontFamily.primary,
                      fontSize: theme.typography.fontSize.base,
                      color: theme.colors.text.secondary,
                      lineHeight: theme.typography.lineHeight.relaxed,
                    }}
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}

            {filteredFAQs.length === 0 && (
              <div style={{ textAlign: 'center', padding: theme.spacing['3xl'] }}>
                <div style={{ fontSize: '64px', marginBottom: theme.spacing.md }}>🔍</div>
                <h3
                  style={{
                    fontFamily: theme.typography.fontFamily.primary,
                    fontSize: theme.typography.fontSize.xl,
                    fontWeight: theme.typography.fontWeight.bold,
                    color: theme.colors.text.primary,
                    marginBottom: theme.spacing.sm,
                  }}
                >
                  No Results Found
                </h3>
                <p
                  style={{
                    fontFamily: theme.typography.fontFamily.primary,
                    fontSize: theme.typography.fontSize.base,
                    color: theme.colors.text.secondary,
                  }}
                >
                  Try adjusting your search or filter to find what you're looking for
                </p>
              </div>
            )}
          </div>

          {/* Contact Support */}
          <div
            style={{
              ...sectionStyles,
              background: `linear-gradient(135deg, ${theme.colors.accent.light}40 0%, ${theme.colors.secondary.light}40 100%)`,
              border: `2px solid ${theme.colors.secondary.main}`,
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '64px', marginBottom: theme.spacing.md }}>💬</div>
            <h2
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize['2xl'],
                fontWeight: theme.typography.fontWeight.bold,
                color: theme.colors.text.primary,
                marginBottom: theme.spacing.md,
              }}
            >
              Still Need Help?
            </h2>
            <p
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.base,
                color: theme.colors.text.secondary,
                marginBottom: theme.spacing.xl,
                maxWidth: '600px',
                margin: `0 auto ${theme.spacing.xl}`,
              }}
            >
              Can't find what you're looking for? Our support team is here to help you. Contact us through
              the Contact Us page or use the chatbot for instant assistance.
            </p>
            <div style={{ display: 'flex', gap: theme.spacing.md, justifyContent: 'center' }}>
              <a
                href="/contact"
                style={{
                  display: 'inline-block',
                  padding: `${theme.spacing.md} ${theme.spacing.xl}`,
                  backgroundColor: theme.colors.secondary.main,
                  color: theme.colors.text.inverse,
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.base,
                  fontWeight: theme.typography.fontWeight.semibold,
                  textDecoration: 'none',
                  borderRadius: theme.borderRadius.md,
                  transition: theme.transitions.fast,
                  cursor: 'pointer',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = theme.colors.secondary.dark;
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = theme.shadows.lg;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = theme.colors.secondary.main;
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                📧 Contact Support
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

export default Help;

