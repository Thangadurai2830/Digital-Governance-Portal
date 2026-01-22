import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useTheme } from '../theme/ThemeProvider';
import { useLanguage } from '../context/LanguageContext';
import { Header, Footer, PrimaryButton, SecondaryButton, InputField } from '../components/GovDesignSystem';
import { ScrollToTop } from '../components/ScrollToTop';

const PaymentPage: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  const amount = searchParams.get('amount') || '0';
  const applicationId = searchParams.get('applicationId') || '';
  
  const [selectedMethod, setSelectedMethod] = useState<string>('');
  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
    upiId: '',
  });

  const paymentMethods = [
    { id: 'card', name: 'Credit/Debit Card', icon: '💳', description: 'Pay securely with your card' },
    { id: 'upi', name: 'UPI Payment', icon: '📱', description: 'Pay using UPI apps' },
    { id: 'netbanking', name: 'Net Banking', icon: '🏦', description: 'Direct bank transfer' },
    { id: 'wallet', name: 'Digital Wallet', icon: '👛', description: 'Paytm, PhonePe, Google Pay' },
  ];

  const handlePayment = () => {
    // Payment processing will be integrated with payment gateway
    console.log('Processing payment...', { selectedMethod, amount, applicationId });
    // Redirect to success page
    navigate(`/payment/success?amount=${amount}&applicationId=${applicationId}`);
  };

  const pageStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    backgroundColor: theme.colors.background.paper,
  };

  const contentStyles: React.CSSProperties = {
    flex: 1,
    padding: `${theme.spacing['2xl']} ${theme.spacing.lg}`,
    maxWidth: '1200px',
    margin: '0 auto',
    width: '100%',
  };

  const cardStyles: React.CSSProperties = {
    backgroundColor: theme.colors.background.default,
    borderRadius: theme.borderRadius.xl,
    boxShadow: theme.shadows.xl,
    padding: theme.spacing['2xl'],
    border: `2px solid ${theme.colors.border.light}`,
  };

  return (
    <div style={pageStyles}>
      <Header />
      
      <main style={contentStyles}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: theme.spacing['2xl'] }}>
          <div style={{
            display: 'inline-block',
            padding: `${theme.spacing.sm} ${theme.spacing.xl}`,
            backgroundColor: theme.colors.primary.main + '15',
            borderRadius: theme.borderRadius.full,
            marginBottom: theme.spacing.md,
          }}>
            <span style={{
              fontSize: theme.typography.fontSize.sm,
              fontWeight: theme.typography.fontWeight.bold,
              color: theme.colors.primary.main,
              letterSpacing: '1px',
            }}>
              SECURE PAYMENT
            </span>
          </div>
          <h1 style={{
            fontFamily: theme.typography.fontFamily.primary,
            fontSize: 'clamp(2rem, 4vw, 2.5rem)',
            fontWeight: theme.typography.fontWeight.bold,
            color: theme.colors.text.primary,
            marginBottom: theme.spacing.md,
          }}>
            Complete Your Payment
          </h1>
          <p style={{
            fontFamily: theme.typography.fontFamily.primary,
            fontSize: theme.typography.fontSize.lg,
            color: theme.colors.text.secondary,
            maxWidth: '600px',
            margin: '0 auto',
          }}>
            Your payment is secured with 256-bit encryption
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: theme.spacing.xl }}>
          {/* Payment Methods */}
          <div style={cardStyles}>
            <h2 style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.xl,
              fontWeight: theme.typography.fontWeight.bold,
              color: theme.colors.text.primary,
              marginBottom: theme.spacing.lg,
            }}>
              Select Payment Method
            </h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing.md }}>
              {paymentMethods.map((method) => (
                <div
                  key={method.id}
                  onClick={() => setSelectedMethod(method.id)}
                  style={{
                    padding: theme.spacing.lg,
                    borderRadius: theme.borderRadius.lg,
                    border: `2px solid ${selectedMethod === method.id ? theme.colors.primary.main : theme.colors.border.default}`,
                    backgroundColor: selectedMethod === method.id ? theme.colors.primary.main + '08' : theme.colors.background.default,
                    cursor: 'pointer',
                    transition: theme.transitions.fast,
                    display: 'flex',
                    alignItems: 'center',
                    gap: theme.spacing.md,
                  }}
                  onMouseEnter={(e) => {
                    if (selectedMethod !== method.id) {
                      e.currentTarget.style.borderColor = theme.colors.primary.light;
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (selectedMethod !== method.id) {
                      e.currentTarget.style.borderColor = theme.colors.border.default;
                      e.currentTarget.style.transform = 'translateY(0)';
                    }
                  }}
                >
                  <span style={{ fontSize: '32px' }}>{method.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{
                      fontFamily: theme.typography.fontFamily.primary,
                      fontSize: theme.typography.fontSize.base,
                      fontWeight: theme.typography.fontWeight.semibold,
                      color: theme.colors.text.primary,
                      marginBottom: theme.spacing.xs,
                    }}>
                      {method.name}
                    </div>
                    <div style={{
                      fontFamily: theme.typography.fontFamily.primary,
                      fontSize: theme.typography.fontSize.sm,
                      color: theme.colors.text.secondary,
                    }}>
                      {method.description}
                    </div>
                  </div>
                  <div style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    border: `2px solid ${selectedMethod === method.id ? theme.colors.primary.main : theme.colors.border.default}`,
                    backgroundColor: selectedMethod === method.id ? theme.colors.primary.main : 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    {selectedMethod === method.id && (
                      <div style={{
                        width: '10px',
                        height: '10px',
                        borderRadius: '50%',
                        backgroundColor: theme.colors.text.inverse,
                      }} />
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Payment Form */}
            {selectedMethod === 'card' && (
              <div style={{ marginTop: theme.spacing.xl }}>
                <h3 style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.lg,
                  fontWeight: theme.typography.fontWeight.semibold,
                  color: theme.colors.text.primary,
                  marginBottom: theme.spacing.lg,
                }}>
                  Enter Card Details
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing.md }}>
                  <InputField
                    label="Card Number"
                    placeholder="1234 5678 9012 3456"
                    value={paymentDetails.cardNumber}
                    onChange={(e) => setPaymentDetails({ ...paymentDetails, cardNumber: e.target.value })}
                    fullWidth
                  />
                  <InputField
                    label="Cardholder Name"
                    placeholder="JOHN DOE"
                    value={paymentDetails.cardName}
                    onChange={(e) => setPaymentDetails({ ...paymentDetails, cardName: e.target.value })}
                    fullWidth
                  />
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: theme.spacing.md }}>
                    <InputField
                      label="Expiry Date"
                      placeholder="MM/YY"
                      value={paymentDetails.expiry}
                      onChange={(e) => setPaymentDetails({ ...paymentDetails, expiry: e.target.value })}
                      fullWidth
                    />
                    <InputField
                      label="CVV"
                      placeholder="123"
                      type="password"
                      value={paymentDetails.cvv}
                      onChange={(e) => setPaymentDetails({ ...paymentDetails, cvv: e.target.value })}
                      fullWidth
                    />
                  </div>
                </div>
              </div>
            )}

            {selectedMethod === 'upi' && (
              <div style={{ marginTop: theme.spacing.xl }}>
                <h3 style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.lg,
                  fontWeight: theme.typography.fontWeight.semibold,
                  color: theme.colors.text.primary,
                  marginBottom: theme.spacing.lg,
                }}>
                  Enter UPI ID
                </h3>
                <InputField
                  label="UPI ID"
                  placeholder="yourname@upi"
                  value={paymentDetails.upiId}
                  onChange={(e) => setPaymentDetails({ ...paymentDetails, upiId: e.target.value })}
                  fullWidth
                />
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div style={cardStyles}>
            <h2 style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.xl,
              fontWeight: theme.typography.fontWeight.bold,
              color: theme.colors.text.primary,
              marginBottom: theme.spacing.lg,
            }}>
              Payment Summary
            </h2>

            <div style={{ padding: theme.spacing.lg, backgroundColor: theme.colors.primary.main + '08', borderRadius: theme.borderRadius.lg, marginBottom: theme.spacing.lg }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.sm,
                  color: theme.colors.text.secondary,
                  marginBottom: theme.spacing.xs,
                }}>
                  Application ID
                </div>
                <div style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.lg,
                  fontWeight: theme.typography.fontWeight.semibold,
                  color: theme.colors.text.primary,
                }}>
                  {applicationId}
                </div>
              </div>
            </div>

            <div style={{ borderBottom: `1px solid ${theme.colors.border.default}`, paddingBottom: theme.spacing.lg, marginBottom: theme.spacing.lg }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: theme.spacing.md }}>
                <span style={{ color: theme.colors.text.secondary }}>Service Fee</span>
                <span style={{ fontWeight: theme.typography.fontWeight.semibold }}>₹{amount}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: theme.spacing.md }}>
                <span style={{ color: theme.colors.text.secondary }}>Processing Fee</span>
                <span style={{ fontWeight: theme.typography.fontWeight.semibold }}>₹{(parseFloat(amount) * 0.02).toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: theme.colors.text.secondary }}>GST (18%)</span>
                <span style={{ fontWeight: theme.typography.fontWeight.semibold }}>₹{(parseFloat(amount) * 0.18).toFixed(2)}</span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: theme.spacing.xl }}>
              <span style={{
                fontSize: theme.typography.fontSize.lg,
                fontWeight: theme.typography.fontWeight.bold,
                color: theme.colors.text.primary,
              }}>
                Total Amount
              </span>
              <span style={{
                fontSize: theme.typography.fontSize['2xl'],
                fontWeight: theme.typography.fontWeight.bold,
                color: theme.colors.primary.main,
              }}>
                ₹{(parseFloat(amount) * 1.2).toFixed(2)}
              </span>
            </div>

            <div style={{ marginBottom: theme.spacing.lg }}>
              <PrimaryButton
                size="lg"
                onClick={handlePayment}
                disabled={!selectedMethod}
                fullWidth
                style={{
                  padding: `${theme.spacing.md} ${theme.spacing.xl}`,
                  fontSize: theme.typography.fontSize.lg,
                  fontWeight: theme.typography.fontWeight.bold,
                }}
              >
                Pay Securely ₹{(parseFloat(amount) * 1.2).toFixed(2)}
              </PrimaryButton>
            </div>

            <SecondaryButton
              size="md"
              onClick={() => navigate(-1)}
              fullWidth
            >
              Cancel Payment
            </SecondaryButton>

            {/* Security Badges */}
            <div style={{ marginTop: theme.spacing.xl, textAlign: 'center' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: theme.spacing.md,
                marginBottom: theme.spacing.md,
              }}>
                <span style={{ fontSize: '24px' }}>🔒</span>
                <span style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.sm,
                  color: theme.colors.text.secondary,
                }}>
                  256-bit SSL Encryption
                </span>
              </div>
              <div style={{
                fontSize: theme.typography.fontSize.xs,
                color: theme.colors.text.secondary,
              }}>
                Your payment information is secure and encrypted
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default PaymentPage;

