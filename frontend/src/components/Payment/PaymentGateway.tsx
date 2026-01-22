import React, { useState } from 'react';
import { useTheme } from '../../theme/ThemeProvider';
import { PrimaryButton, SecondaryButton, InputField, SelectDropdown } from '../GovDesignSystem';

export interface PaymentDetails {
  method: 'upi' | 'card' | 'netbanking' | '';
  amount: number;
  transactionId?: string;
  upiId?: string;
  cardNumber?: string;
  cardExpiry?: string;
  cardCVV?: string;
  bankName?: string;
}

export interface PaymentGatewayProps {
  amount: number;
  serviceName: string;
  onPaymentSuccess: (details: PaymentDetails) => void;
  onCancel: () => void;
}

export const PaymentGateway: React.FC<PaymentGatewayProps> = ({
  amount,
  serviceName,
  onPaymentSuccess,
  onCancel,
}) => {
  const { theme } = useTheme();
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking' | ''>('');
  const [processing, setProcessing] = useState(false);
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  
  // UPI
  const [upiId, setUpiId] = useState('');
  
  // Card
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVV, setCardCVV] = useState('');
  const [cardholderName, setCardholderName] = useState('');
  
  // Net Banking
  const [selectedBank, setSelectedBank] = useState('');

  const banks = [
    { value: '', label: 'Select Bank' },
    { value: 'sbi', label: 'State Bank of India' },
    { value: 'hdfc', label: 'HDFC Bank' },
    { value: 'icici', label: 'ICICI Bank' },
    { value: 'axis', label: 'Axis Bank' },
    { value: 'pnb', label: 'Punjab National Bank' },
    { value: 'bob', label: 'Bank of Baroda' },
    { value: 'canara', label: 'Canara Bank' },
  ];

  const validateUPI = (): boolean => {
    const newErrors: {[key: string]: string} = {};
    
    if (!upiId) {
      newErrors.upiId = 'UPI ID is required';
    } else if (!/^[\w.-]+@[\w.-]+$/.test(upiId)) {
      newErrors.upiId = 'Invalid UPI ID format (e.g., user@paytm)';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateCard = (): boolean => {
    const newErrors: {[key: string]: string} = {};
    
    if (!cardNumber || cardNumber.replace(/\s/g, '').length !== 16) {
      newErrors.cardNumber = 'Invalid card number';
    }
    
    if (!cardExpiry || !/^\d{2}\/\d{2}$/.test(cardExpiry)) {
      newErrors.cardExpiry = 'Invalid expiry (MM/YY)';
    }
    
    if (!cardCVV || cardCVV.length !== 3) {
      newErrors.cardCVV = 'Invalid CVV';
    }
    
    if (!cardholderName) {
      newErrors.cardholderName = 'Cardholder name is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateNetBanking = (): boolean => {
    const newErrors: {[key: string]: string} = {};
    
    if (!selectedBank) {
      newErrors.bank = 'Please select a bank';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePayment = async () => {
    let isValid = false;
    
    if (paymentMethod === 'upi') {
      isValid = validateUPI();
    } else if (paymentMethod === 'card') {
      isValid = validateCard();
    } else if (paymentMethod === 'netbanking') {
      isValid = validateNetBanking();
    }
    
    if (!isValid) return;
    
    setProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      const transactionId = 'TXN' + Date.now() + Math.random().toString(36).substr(2, 9).toUpperCase();
      
      const paymentDetails: PaymentDetails = {
        method: paymentMethod as 'upi' | 'card' | 'netbanking',
        amount,
        transactionId,
        ...(paymentMethod === 'upi' && { upiId }),
        ...(paymentMethod === 'card' && { cardNumber: '****' + cardNumber.slice(-4) }),
        ...(paymentMethod === 'netbanking' && { bankName: banks.find(b => b.value === selectedBank)?.label }),
      };
      
      setProcessing(false);
      onPaymentSuccess(paymentDetails);
    }, 2000);
  };

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, '');
    const chunks = cleaned.match(/.{1,4}/g);
    return chunks ? chunks.join(' ') : cleaned;
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 16);
    setCardNumber(formatCardNumber(value));
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
      value = value.slice(0, 2) + '/' + value.slice(2, 4);
    }
    setCardExpiry(value);
  };

  const containerStyles: React.CSSProperties = {
    padding: theme.spacing['2xl'],
    backgroundColor: theme.colors.background.paper,
    borderRadius: theme.borderRadius.xl,
    border: `2px solid ${theme.colors.border.default}`,
  };

  const amountBoxStyles: React.CSSProperties = {
    padding: theme.spacing.xl,
    backgroundColor: `${theme.colors.primary.light}10`,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing['2xl'],
    textAlign: 'center',
    border: `2px solid ${theme.colors.primary.light}40`,
  };

  const methodButtonStyles = (method: string): React.CSSProperties => ({
    flex: 1,
    padding: theme.spacing.lg,
    border: `2px solid ${paymentMethod === method ? theme.colors.primary.main : theme.colors.border.default}`,
    borderRadius: theme.borderRadius.lg,
    backgroundColor: paymentMethod === method ? `${theme.colors.primary.light}10` : theme.colors.background.default,
    cursor: 'pointer',
    transition: theme.transitions.fast,
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.sm,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
  });

  return (
    <div style={containerStyles}>
      {/* Amount Display */}
      <div style={amountBoxStyles}>
        <p
          style={{
            fontFamily: theme.typography.fontFamily.primary,
            fontSize: theme.typography.fontSize.sm,
            color: theme.colors.text.secondary,
            marginBottom: theme.spacing.sm,
          }}
        >
          Service: {serviceName}
        </p>
        <p
          style={{
            fontFamily: theme.typography.fontFamily.primary,
            fontSize: theme.typography.fontSize['4xl'],
            fontWeight: theme.typography.fontWeight.extrabold,
            color: theme.colors.primary.main,
            margin: 0,
          }}
        >
          ₹{amount.toLocaleString('en-IN')}
        </p>
        <p
          style={{
            fontFamily: theme.typography.fontFamily.primary,
            fontSize: theme.typography.fontSize.xs,
            color: theme.colors.text.secondary,
            marginTop: theme.spacing.sm,
          }}
        >
          (Inclusive of all taxes)
        </p>
      </div>

      {/* Payment Method Selection */}
      <h3
        style={{
          fontFamily: theme.typography.fontFamily.primary,
          fontSize: theme.typography.fontSize.lg,
          fontWeight: theme.typography.fontWeight.bold,
          color: theme.colors.text.primary,
          marginBottom: theme.spacing.lg,
        }}
      >
        Select Payment Method
      </h3>

      <div style={{ display: 'flex', gap: theme.spacing.md, marginBottom: theme.spacing['2xl'] }}>
        <button
          type="button"
          onClick={() => setPaymentMethod('upi')}
          style={methodButtonStyles('upi')}
          onMouseEnter={(e) => {
            if (paymentMethod !== 'upi') {
              e.currentTarget.style.borderColor = theme.colors.primary.light;
              e.currentTarget.style.transform = 'translateY(-2px)';
            }
          }}
          onMouseLeave={(e) => {
            if (paymentMethod !== 'upi') {
              e.currentTarget.style.borderColor = theme.colors.border.default;
              e.currentTarget.style.transform = 'translateY(0)';
            }
          }}
        >
          <div style={{ fontSize: '32px', marginBottom: theme.spacing.sm }}>📱</div>
          UPI
        </button>

        <button
          type="button"
          onClick={() => setPaymentMethod('card')}
          style={methodButtonStyles('card')}
          onMouseEnter={(e) => {
            if (paymentMethod !== 'card') {
              e.currentTarget.style.borderColor = theme.colors.primary.light;
              e.currentTarget.style.transform = 'translateY(-2px)';
            }
          }}
          onMouseLeave={(e) => {
            if (paymentMethod !== 'card') {
              e.currentTarget.style.borderColor = theme.colors.border.default;
              e.currentTarget.style.transform = 'translateY(0)';
            }
          }}
        >
          <div style={{ fontSize: '32px', marginBottom: theme.spacing.sm }}>💳</div>
          Card
        </button>

        <button
          type="button"
          onClick={() => setPaymentMethod('netbanking')}
          style={methodButtonStyles('netbanking')}
          onMouseEnter={(e) => {
            if (paymentMethod !== 'netbanking') {
              e.currentTarget.style.borderColor = theme.colors.primary.light;
              e.currentTarget.style.transform = 'translateY(-2px)';
            }
          }}
          onMouseLeave={(e) => {
            if (paymentMethod !== 'netbanking') {
              e.currentTarget.style.borderColor = theme.colors.border.default;
              e.currentTarget.style.transform = 'translateY(0)';
            }
          }}
        >
          <div style={{ fontSize: '32px', marginBottom: theme.spacing.sm }}>🏦</div>
          Net Banking
        </button>
      </div>

      {/* Payment Forms */}
      {paymentMethod === 'upi' && (
        <div style={{ marginBottom: theme.spacing.xl }}>
          <InputField
            label="UPI ID"
            type="text"
            placeholder="yourname@paytm"
            value={upiId}
            onChange={(e) => setUpiId(e.target.value)}
            error={errors.upiId}
            required
          />
          <p
            style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.xs,
              color: theme.colors.text.secondary,
              marginTop: theme.spacing.sm,
            }}
          >
            💡 Enter your UPI ID (e.g., 9876543210@paytm, username@upi)
          </p>
        </div>
      )}

      {paymentMethod === 'card' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing.md, marginBottom: theme.spacing.xl }}>
          <InputField
            label="Card Number"
            type="text"
            placeholder="1234 5678 9012 3456"
            value={cardNumber}
            onChange={handleCardNumberChange}
            error={errors.cardNumber}
            required
            maxLength={19}
          />
          <InputField
            label="Cardholder Name"
            type="text"
            placeholder="Name on card"
            value={cardholderName}
            onChange={(e) => setCardholderName(e.target.value.toUpperCase())}
            error={errors.cardholderName}
            required
          />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: theme.spacing.md }}>
            <InputField
              label="Expiry Date"
              type="text"
              placeholder="MM/YY"
              value={cardExpiry}
              onChange={handleExpiryChange}
              error={errors.cardExpiry}
              required
              maxLength={5}
            />
            <InputField
              label="CVV"
              type="password"
              placeholder="123"
              value={cardCVV}
              onChange={(e) => setCardCVV(e.target.value.replace(/\D/g, '').slice(0, 3))}
              error={errors.cardCVV}
              required
              maxLength={3}
            />
          </div>
          <div
            style={{
              padding: theme.spacing.md,
              backgroundColor: `${theme.colors.status.info}10`,
              borderRadius: theme.borderRadius.md,
              display: 'flex',
              alignItems: 'flex-start',
              gap: theme.spacing.sm,
            }}
          >
            <span>🔒</span>
            <p
              style={{
                fontFamily: theme.typography.fontFamily.primary,
                fontSize: theme.typography.fontSize.xs,
                color: theme.colors.text.secondary,
                margin: 0,
              }}
            >
              Your card details are encrypted and secure. We never store your CVV.
            </p>
          </div>
        </div>
      )}

      {paymentMethod === 'netbanking' && (
        <div style={{ marginBottom: theme.spacing.xl }}>
          <SelectDropdown
            label="Select Your Bank"
            options={banks}
            value={selectedBank}
            onChange={(e) => setSelectedBank(e.target.value)}
            required
            fullWidth
          />
          {errors.bank && (
            <p style={{ color: theme.colors.status.error, fontSize: theme.typography.fontSize.sm, marginTop: theme.spacing.xs }}>
              {errors.bank}
            </p>
          )}
          <p
            style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.xs,
              color: theme.colors.text.secondary,
              marginTop: theme.spacing.sm,
            }}
          >
            💡 You will be redirected to your bank's secure login page
          </p>
        </div>
      )}

      {/* Action Buttons */}
      {paymentMethod && (
        <div style={{ display: 'flex', gap: theme.spacing.md, marginTop: theme.spacing.xl }}>
          <SecondaryButton onClick={onCancel} disabled={processing} style={{ flex: 1 }}>
            Cancel
          </SecondaryButton>
          <PrimaryButton onClick={handlePayment} disabled={processing} style={{ flex: 2 }}>
            {processing ? '⏳ Processing...' : `Pay ₹${amount.toLocaleString('en-IN')}`}
          </PrimaryButton>
        </div>
      )}

      {processing && (
        <div
          style={{
            marginTop: theme.spacing.xl,
            padding: theme.spacing.lg,
            backgroundColor: `${theme.colors.status.warning}10`,
            borderRadius: theme.borderRadius.md,
            textAlign: 'center',
          }}
        >
          <p
            style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.sm,
              color: theme.colors.text.primary,
              margin: 0,
            }}
          >
            ⏳ Please wait... Processing your payment securely
          </p>
        </div>
      )}
    </div>
  );
};
