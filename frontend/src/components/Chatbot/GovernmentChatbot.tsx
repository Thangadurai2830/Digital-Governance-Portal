import React, { useState, useRef, useEffect } from 'react';
import { useTheme } from '../../theme/ThemeProvider';
import { IconButton, PrimaryButton } from '../GovDesignSystem';

export interface ChatMessage {
  id: string;
  type: 'user' | 'bot';
  message: string;
  timestamp: Date;
  suggestions?: string[];
}

interface GovernmentChatbotProps {
  onServiceSelect?: (serviceName: string) => void;
}

const FAQ_ANSWERS: { [key: string]: string } = {
  'how to apply': '📝 **How to Apply for Services:**\n\n1. Browse Services: Visit the Services Catalog to view all available services\n2. Select Service: Choose your desired service (License, Permit, Registration, or Certificate)\n3. Review Requirements: Check the service details, required documents, fees, and processing time\n4. Create Account: Register or log in to your account\n5. Fill Application: Complete the online application form with accurate details\n6. Upload Documents: Attach all required documents (PDF, JPEG, PNG formats)\n7. Make Payment: Pay the service fees online using UPI, Card, or Net Banking\n8. Submit: Review and submit your application\n9. Track Status: Monitor your application progress in the Dashboard\n\n✅ You\'ll receive email notifications at each step!',
  
  'required documents': '📄 **Required Documents Information:**\n\nCommon documents needed:\n• Aadhaar Card (Identity Proof)\n• PAN Card (For financial services)\n• Address Proof (Utility bill, Rent agreement)\n• Passport-size Photographs\n• Service-specific documents (varies by service)\n\n📌 Tips:\n- Ensure documents are clear and readable\n- Accepted formats: PDF, JPEG, PNG\n- Maximum file size: 5MB per document\n- Documents should be valid and not expired\n\n💡 Each service page shows the exact documents required. Check before applying!',
  
  'application status': '🔍 **Track Your Application:**\n\n**Method 1: Dashboard**\n- Log in to your account\n- Go to Dashboard\n- View "Recent Applications" section\n- Click on any application to see details\n\n**Method 2: Application Tracking**\n- Navigate to "Track Application"\n- Enter your Application ID\n- View real-time status with timeline\n\n**Status Types:**\n✅ Submitted - Application received\n⏳ In Review - Being processed\n✔️ Approved - Application approved\n❌ Rejected - Needs revision\n\n📧 Email notifications sent for status changes!',
  
  'payment': '💳 **Payment Information:**\n\n**Accepted Payment Methods:**\n1. UPI (Google Pay, PhonePe, Paytm)\n2. Credit/Debit Cards (Visa, Mastercard, RuPay)\n3. Net Banking (All major banks)\n4. Digital Wallets\n\n**Payment Process:**\n1. Complete application form\n2. Review total fees\n3. Choose payment method\n4. Enter payment details securely\n5. Complete transaction\n6. Download payment receipt\n\n🔒 All payments are secure and encrypted\n💰 Service fees vary by service type\n📄 Receipts available for download immediately\n🔄 Refund processed if application rejected by portal error',
  
  'processing time': '⏱️ **Processing Time Guide:**\n\n**Priority Levels:**\n\n🔴 High Priority (3-5 working days)\n- Payment issues\n- Service denials\n- Urgent certificates\n\n🟡 Medium Priority (7-15 working days)\n- Processing delays\n- Document verification\n- Standard licenses\n\n🟢 Normal Priority (15-30 working days)\n- Regular services\n- Complex registrations\n- Multi-step approvals\n\n**Track SLA Status:**\n- View estimated completion date\n- Get alerts for delays\n- See current workflow step\n- Escalation if needed\n\n📊 Check specific service page for exact timeline!',
  
  'document verification': '✅ **Document Verification Process:**\n\n**Automatic Verification:**\n- OCR (Optical Character Recognition) scans documents\n- AI validates document authenticity\n- Cross-checks with government databases\n- Usually completes within 24 hours\n\n**Verification Status:**\n✓ Verified - Document approved\n⏳ Pending - Under review\n ⚠️ Needs Attention - Reupload required\n❌ Rejected - Invalid/unclear document\n\n**If Verification Fails:**\n1. You\'ll receive email notification\n2. Check rejection reason in Dashboard\n3. Reupload clear, valid documents\n4. Verification resumes automatically\n\n💡 Ensure documents are:\n- Clear and readable\n- Valid and not expired\n- In correct format (PDF/JPEG/PNG)\n- Under 5MB file size',
  
  'application rejection': '❌ **Application Rejection Guide:**\n\n**Common Reasons:**\n• Incomplete information\n• Invalid documents\n• Eligibility criteria not met\n• Unclear document scans\n• Missing required documents\n• Payment issues\n\n**What to Do:**\n1. Check rejection notification (email + dashboard)\n2. Review rejection reason carefully\n3. Address the issues mentioned\n4. Gather correct documents\n5. Reapply with corrections\n\n**Reapplication Process:**\n- Same service, new application\n- Previous payment may not be refunded\n- Correct all errors before submission\n- Contact support if reason unclear\n\n📞 Need help? Call: 1800-XXX-XXXX\n📧 Email: support@governance-portal.gov.in',

  'grievance': '📢 **Grievance Redressal:**\n\nFile complaints about:\n• Application delays\n• Document issues\n• Payment problems\n• Staff behavior\n• Service quality\n\n**Steps:**\n1. Go to Grievance Redressal page\n2. Fill complaint form with details\n3. Submit with evidence if any\n4. Get tracking number via email\n5. Track resolution status\n\n⏱️ Response Time:\n- High priority: 3-5 days\n- Medium: 7-15 days\n- Normal: 15-30 days\n\n🔝 Escalation available if unresolved',

  'contact support': '📞 **Contact Support:**\n\n**Helpline:** 1800-XXX-XXXX\n(Toll-Free, Monday-Saturday, 9 AM-6 PM IST)\n\n**Email:** support@governance-portal.gov.in\n(Response within 24-48 hours)\n\n**In-Person:**\nVisit nearest government service center\n\n**Online Help:**\n- Browse Help & Support section\n- Check FAQ page\n- Use this chatbot for instant help\n\n💬 We\'re here to help you!',
};

const SERVICE_SUGGESTIONS = [
  'Building Permit',
  'Trade License',
  'Driving License',
  'Food License (FSSAI)',
  'Birth Certificate',
  'Income Certificate',
  'Property Registration',
  'Electrical Permit',
];

export const GovernmentChatbot: React.FC<GovernmentChatbotProps> = ({ onServiceSelect }) => {
  const { theme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      type: 'bot',
      message: '👋 Hello! I\'m your Digital Governance Assistant. How can I help you today?\n\nI can assist you with:\n✅ Applying for services\n📄 Document requirements\n📊 Application tracking\n💳 Payment information\n⏱️ Processing times\n📢 Filing grievances\n\nAsk me anything!',
      timestamp: new Date(),
      suggestions: ['How to apply?', 'Required documents', 'Application status', 'Payment'],
    },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const generateMessageId = () => `msg-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

  const findAnswer = (query: string): string | null => {
    const lowerQuery = query.toLowerCase();
    
    // Check exact matches first
    for (const [key, answer] of Object.entries(FAQ_ANSWERS)) {
      if (lowerQuery.includes(key)) {
        return answer;
      }
    }

    // Additional query patterns
    if (lowerQuery.includes('hello') || lowerQuery.includes('hi') || lowerQuery.includes('hey')) {
      return '👋 Hello! I\'m here to help you with government services. You can ask me about:\n\n• How to apply for services\n• Document requirements\n• Application status tracking\n• Payment methods\n• Processing times\n• Grievance filing\n\nWhat would you like to know?';
    }

    if (lowerQuery.includes('help') || lowerQuery.includes('support')) {
      return FAQ_ANSWERS['contact support'];
    }

    if (lowerQuery.includes('complain') || lowerQuery.includes('grievance') || lowerQuery.includes('issue')) {
      return FAQ_ANSWERS['grievance'];
    }

    if (lowerQuery.includes('time') || lowerQuery.includes('duration') || lowerQuery.includes('long')) {
      return FAQ_ANSWERS['processing time'];
    }

    if (lowerQuery.includes('reject') || lowerQuery.includes('denied') || lowerQuery.includes('refuse')) {
      return FAQ_ANSWERS['application rejection'];
    }

    if (lowerQuery.includes('verify') || lowerQuery.includes('verification') || lowerQuery.includes('authentic')) {
      return FAQ_ANSWERS['document verification'];
    }

    if (lowerQuery.includes('license')) {
      return '📋 **Licenses Available:**\n\n• Driving License (New & Renewal)\n• Business License\n• Food License (FSSAI)\n• Trade License\n• Professional Licenses\n\nVisit Services > Licenses to browse all options and apply!\n\nNeed specific information about any license?';
    }

    if (lowerQuery.includes('permit')) {
      return '🔖 **Permits Available:**\n\n• Building Construction Permit\n• Electrical Installation Permit\n• Agriculture Permits\n• Water Usage Permits\n\nVisit Services > Permits to view details and requirements!\n\nWant to know about a specific permit?';
    }

    if (lowerQuery.includes('registration')) {
      return '📝 **Registration Services:**\n\n• Birth Certificate Registration\n• Death Certificate Registration\n• Marriage Registration\n• Property Registration\n• Vehicle Registration\n\nVisit Services > Registrations to get started!\n\nNeed details about any registration?';
    }

    if (lowerQuery.includes('certificate')) {
      return '🎓 **Certificates Available:**\n\n• Income Certificate\n• Domicile Certificate\n• Caste Certificate\n• Birth Certificate\n• Character Certificate\n\nVisit Services > Certificates to apply!\n\nWant specific certificate information?';
    }

    if (lowerQuery.includes('fee') || lowerQuery.includes('cost') || lowerQuery.includes('charge')) {
      return '💰 **Service Fees:**\n\nFees vary by service type:\n• Basic certificates: ₹0 - ₹100\n• Registrations: ₹100 - ₹1,000\n• Licenses: ₹200 - ₹2,000\n• Permits: ₹300 - ₹5,000\n\n📌 Exact fees shown on each service page\n💳 Pay online via UPI, Card, or Net Banking\n📄 Receipts provided immediately\n\nCheck specific service for exact amount!';
    }

    if (lowerQuery.includes('aadhaar') || lowerQuery.includes('aadhar')) {
      return '🆔 **Aadhaar Information:**\n\nAadhaar is required for most services as:\n• Primary identity proof\n• Address verification\n• Government authentication\n\n📌 Ensure:\n- Aadhaar is linked to mobile number\n- Details are up-to-date\n- Card is not expired\n\n🔒 Your Aadhaar data is encrypted and secure!';
    }

    if (lowerQuery.includes('login') || lowerQuery.includes('register') || lowerQuery.includes('account')) {
      return '👤 **Account Management:**\n\n**Create Account:**\n1. Click "Register" button\n2. Enter email and phone\n3. Verify with OTP\n4. Complete profile\n5. Start applying!\n\n**Login Issues:**\n• Reset password if forgotten\n• Check email for OTP\n• Clear browser cache\n• Try different browser\n\n🔒 Accounts are secured with Aadhaar authentication!';
    }

    return null;
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: ChatMessage = {
      id: generateMessageId(),
      type: 'user',
      message: input.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setTyping(true);

    // Simulate bot thinking
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const answer = findAnswer(userMessage.message);
    
    let botMessage: ChatMessage;
    if (answer) {
      botMessage = {
        id: generateMessageId(),
        type: 'bot',
        message: answer,
        timestamp: new Date(),
        suggestions: ['More help', 'Application status', 'Services'],
      };
    } else {
      botMessage = {
        id: generateMessageId(),
        type: 'bot',
        message: '🤔 I\'m not sure I understood that completely. Let me help you better!\n\n**You can ask me about:**\n\n📝 Services & Applications\n• How to apply\n• Licenses, Permits, Registrations\n• Certificates\n\n📄 Documents & Verification\n• Required documents\n• Document verification status\n\n📊 Status & Tracking\n• Application status\n• Processing times\n• Timeline tracking\n\n💳 Payments & Fees\n• Payment methods\n• Service fees\n• Receipt download\n\n📞 Support & Help\n• Contact information\n• Grievance filing\n• Common issues\n\n**Or try these:**',
        timestamp: new Date(),
        suggestions: ['How to apply?', 'Required documents', 'Track application', 'Contact support'],
      };
    }

    setMessages((prev) => [...prev, botMessage]);
    setTyping(false);
  };

  const handleSuggestion = (suggestion: string) => {
    setInput(suggestion);
    inputRef.current?.focus();
  };

  const handleServiceSuggestion = (service: string) => {
    const message: ChatMessage = {
      id: generateMessageId(),
      type: 'user',
      message: `Tell me about ${service}`,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, message]);
    setTyping(true);

    setTimeout(() => {
      const botMessage: ChatMessage = {
        id: generateMessageId(),
        type: 'bot',
        message: `${service} is available in our Services Catalog. You can view details, requirements, fees, and processing time. Would you like to apply?`,
        timestamp: new Date(),
        suggestions: [`Apply for ${service}`, 'View all services'],
      };

      setMessages((prev) => [...prev, botMessage]);
      setTyping(false);

      if (onServiceSelect) {
        setTimeout(() => onServiceSelect(service), 500);
      }
    }, 1000);
  };

  const chatContainerStyles: React.CSSProperties = {
    position: 'fixed',
    bottom: isOpen ? '20px' : '20px',
    right: '20px',
    width: isOpen ? '380px' : '60px',
    maxWidth: isOpen ? 'calc(100vw - 40px)' : '60px',
    height: isOpen ? '600px' : '60px',
    maxHeight: isOpen ? 'calc(100vh - 120px)' : '60px', // Account for header (~80px) + top margin (20px) + bottom margin (20px)
    backgroundColor: theme.colors.background.default,
    borderRadius: theme.borderRadius.xl,
    boxShadow: theme.shadows['2xl'],
    display: 'flex',
    flexDirection: 'column',
    transition: theme.transitions.normal,
    zIndex: 999, // Below header (1020) but above other content
    border: `2px solid ${theme.colors.border.light}`,
    overflow: 'hidden',
  };

  const chatHeaderStyles: React.CSSProperties = {
    padding: `${theme.spacing.md} ${theme.spacing.lg}`,
    backgroundColor: theme.colors.primary.main,
    color: theme.colors.text.inverse,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: `2px solid ${theme.colors.primary.dark}`,
  };

  const messagesContainerStyles: React.CSSProperties = {
    flex: 1,
    overflowY: 'auto',
    padding: theme.spacing.md,
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.md,
  };

  const messageStyles = (type: 'user' | 'bot'): React.CSSProperties => ({
    maxWidth: '80%',
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.sm,
    lineHeight: theme.typography.lineHeight.relaxed,
    alignSelf: type === 'user' ? 'flex-end' : 'flex-start',
    backgroundColor: type === 'user' ? theme.colors.primary.main : theme.colors.background.paper,
    color: type === 'user' ? theme.colors.text.inverse : theme.colors.text.primary,
    border: type === 'bot' ? `1px solid ${theme.colors.border.default}` : 'none',
    whiteSpace: 'pre-wrap',
  });

  if (!isOpen) {
    return (
      <button
        aria-label="Open chatbot"
        title="Chat with Digital Governance Assistant"
        onClick={() => setIsOpen(true)}
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          background: `linear-gradient(135deg, ${theme.colors.primary.main} 0%, ${theme.colors.primary.dark} 100%)`,
          color: theme.colors.text.inverse,
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '28px',
          boxShadow: '0 8px 24px rgba(30, 64, 175, 0.35), 0 4px 12px rgba(0, 0, 0, 0.15)',
          zIndex: 999,
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          outline: 'none',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.1)';
          e.currentTarget.style.boxShadow = '0 12px 32px rgba(30, 64, 175, 0.45), 0 6px 16px rgba(0, 0, 0, 0.2)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 8px 24px rgba(30, 64, 175, 0.35), 0 4px 12px rgba(0, 0, 0, 0.15)';
        }}
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.15))' }}
        >
          <path
            d="M20 2H4C2.9 2 2.01 2.9 2.01 4L2 22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM18 14H6V12H18V14ZM18 11H6V9H18V11ZM18 8H6V6H18V8Z"
            fill="currentColor"
          />
        </svg>
        <div
          style={{
            position: 'absolute',
            top: '-2px',
            right: '-2px',
            width: '18px',
            height: '18px',
            borderRadius: '50%',
            backgroundColor: theme.colors.status.success,
            border: `3px solid ${theme.colors.background.default}`,
            animation: 'pulse 2s infinite',
          }}
        />
        <style>{`
          @keyframes pulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.7; transform: scale(0.95); }
          }
        `}</style>
      </button>
    );
  }

  return (
    <div style={chatContainerStyles}>
      <div style={chatHeaderStyles}>
        <div style={{ flex: 1, minWidth: 0, marginRight: theme.spacing.md }}>
          <h3
            style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.base,
              fontWeight: theme.typography.fontWeight.bold,
              margin: 0,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            Digital Governance Assistant
          </h3>
          <p
            style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.xs,
              margin: 0,
              opacity: 0.9,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            Online • Usually replies instantly
          </p>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          aria-label="Close chatbot"
          title="Close chat"
          style={{
            width: '36px',
            height: '36px',
            borderRadius: theme.borderRadius.full,
            border: `2px solid ${theme.colors.text.inverse}`,
            backgroundColor: 'rgba(255, 255, 255, 0.25)',
            color: theme.colors.text.inverse,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: theme.typography.fontFamily.primary,
            fontSize: '24px',
            fontWeight: theme.typography.fontWeight.bold,
            lineHeight: 1,
            transition: theme.transitions.fast,
            padding: 0,
            outline: 'none',
            flexShrink: 0,
            marginLeft: theme.spacing.md,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = theme.colors.text.inverse;
            e.currentTarget.style.color = theme.colors.primary.main;
            e.currentTarget.style.transform = 'scale(1.1)';
            e.currentTarget.style.boxShadow = theme.shadows.md;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.25)';
            e.currentTarget.style.color = theme.colors.text.inverse;
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          ×
        </button>
      </div>

      <div style={messagesContainerStyles}>
        {messages.map((msg) => (
          <div key={msg.id}>
            <div style={messageStyles(msg.type)}>{msg.message}</div>
            {msg.suggestions && msg.suggestions.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: theme.spacing.xs, marginTop: theme.spacing.xs }}>
                {msg.suggestions.map((suggestion, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSuggestion(suggestion)}
                    style={{
                      padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
                      backgroundColor: theme.colors.primary.light + '20',
                      color: theme.colors.primary.main,
                      border: `1px solid ${theme.colors.primary.main}40`,
                      borderRadius: theme.borderRadius.md,
                      cursor: 'pointer',
                      fontFamily: theme.typography.fontFamily.primary,
                      fontSize: theme.typography.fontSize.xs,
                    }}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
        {typing && (
          <div style={messageStyles('bot')}>
            <span>Typing</span>
            <span style={{ animation: 'blink 1s infinite' }}>...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Service Suggestions */}
      {messages.length === 1 && (
        <div style={{ padding: theme.spacing.md, borderTop: `1px solid ${theme.colors.border.default}` }}>
          <p
            style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.xs,
              color: theme.colors.text.secondary,
              marginBottom: theme.spacing.sm,
            }}
          >
            Popular Services:
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: theme.spacing.xs }}>
            {SERVICE_SUGGESTIONS.slice(0, 3).map((service) => (
              <button
                key={service}
                onClick={() => handleServiceSuggestion(service)}
                style={{
                  padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
                  backgroundColor: theme.colors.background.paper,
                  color: theme.colors.text.primary,
                  border: `1px solid ${theme.colors.border.default}`,
                  borderRadius: theme.borderRadius.md,
                  cursor: 'pointer',
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.xs,
                }}
              >
                {service}
              </button>
            ))}
          </div>
        </div>
      )}

      <div style={{ padding: theme.spacing.md, borderTop: `1px solid ${theme.colors.border.default}` }}>
        <div style={{ display: 'flex', gap: theme.spacing.sm }}>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your message..."
            style={{
              flex: 1,
              padding: theme.spacing.sm,
              border: `1px solid ${theme.colors.border.default}`,
              borderRadius: theme.borderRadius.md,
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.sm,
              outline: 'none',
            }}
          />
          <PrimaryButton onClick={handleSend} size="sm" disabled={!input.trim() || typing}>
            Send
          </PrimaryButton>
        </div>
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>
    </div>
  );
};

