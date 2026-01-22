import React from 'react';
import { useTheme } from '../../theme/ThemeProvider';
import { PrimaryButton, SecondaryButton } from '../GovDesignSystem';
import { paymentService } from '../../services/paymentService';

export interface PaymentReceiptProps {
  paymentId: string;
  receipt: {
    receiptId: string;
    paymentId: string;
    applicationId: string;
    amount: number;
    currency: string;
    paymentMethod: string;
    transactionId: string;
    paidAt: string;
  };
  onClose?: () => void;
}

export const PaymentReceipt: React.FC<PaymentReceiptProps> = ({ receipt, onClose }) => {
  const { theme } = useTheme();

  const handleDownload = async () => {
    try {
      const blob = await paymentService.downloadReceipt(receipt.paymentId);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `receipt-${receipt.receiptId}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Failed to download receipt:', error);
      alert('Failed to download receipt. Please try again.');
    }
  };

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: receipt.currency,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const containerStyles: React.CSSProperties = {
    maxWidth: '600px',
    margin: '0 auto',
    padding: theme.spacing.xl,
    backgroundColor: theme.colors.background.default,
    borderRadius: theme.borderRadius.lg,
    boxShadow: theme.shadows.lg,
  };

  const headerStyles: React.CSSProperties = {
    textAlign: 'center',
    paddingBottom: theme.spacing.xl,
    borderBottom: `2px solid ${theme.colors.border.default}`,
    marginBottom: theme.spacing.xl,
  };

  const rowStyles: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    padding: `${theme.spacing.md} 0`,
    borderBottom: `1px solid ${theme.colors.border.light}`,
  };

  return (
    <div style={containerStyles}>
      <div style={headerStyles}>
        <h2
          style={{
            fontFamily: theme.typography.fontFamily.primary,
            fontSize: theme.typography.fontSize['2xl'],
            fontWeight: theme.typography.fontWeight.bold,
            color: theme.colors.text.primary,
            marginBottom: theme.spacing.sm,
          }}
        >
          Payment Receipt
        </h2>
        <p
          style={{
            fontFamily: theme.typography.fontFamily.primary,
            fontSize: theme.typography.fontSize.sm,
            color: theme.colors.text.secondary,
          }}
        >
          Receipt ID: {receipt.receiptId}
        </p>
      </div>

      <div>
        <div style={rowStyles}>
          <span
            style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.base,
              color: theme.colors.text.secondary,
            }}
          >
            Transaction ID
          </span>
          <span
            style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.base,
              fontWeight: theme.typography.fontWeight.semibold,
              color: theme.colors.text.primary,
            }}
          >
            {receipt.transactionId}
          </span>
        </div>

        <div style={rowStyles}>
          <span
            style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.base,
              color: theme.colors.text.secondary,
            }}
          >
            Application ID
          </span>
          <span
            style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.base,
              fontWeight: theme.typography.fontWeight.semibold,
              color: theme.colors.text.primary,
            }}
          >
            {receipt.applicationId}
          </span>
        </div>

        <div style={rowStyles}>
          <span
            style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.base,
              color: theme.colors.text.secondary,
            }}
          >
            Payment Method
          </span>
          <span
            style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.base,
              fontWeight: theme.typography.fontWeight.semibold,
              color: theme.colors.text.primary,
            }}
          >
            {receipt.paymentMethod.toUpperCase()}
          </span>
        </div>

        <div style={rowStyles}>
          <span
            style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.base,
              color: theme.colors.text.secondary,
            }}
          >
            Amount Paid
          </span>
          <span
            style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.xl,
              fontWeight: theme.typography.fontWeight.bold,
              color: theme.colors.status.success,
            }}
          >
            {formatCurrency(receipt.amount)}
          </span>
        </div>

        <div style={rowStyles}>
          <span
            style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.base,
              color: theme.colors.text.secondary,
            }}
          >
            Payment Date
          </span>
          <span
            style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.base,
              fontWeight: theme.typography.fontWeight.semibold,
              color: theme.colors.text.primary,
            }}
          >
            {formatDate(receipt.paidAt)}
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', gap: theme.spacing.md, marginTop: theme.spacing.xl }}>
        <PrimaryButton onClick={handleDownload} fullWidth>
          Download Receipt (PDF)
        </PrimaryButton>
        {onClose && (
          <SecondaryButton onClick={onClose} fullWidth>
            Close
          </SecondaryButton>
        )}
      </div>

      <p
        style={{
          fontFamily: theme.typography.fontFamily.primary,
          fontSize: theme.typography.fontSize.xs,
          color: theme.colors.text.secondary,
          textAlign: 'center',
          marginTop: theme.spacing.md,
        }}
      >
        This is a computer-generated receipt. No signature required.
      </p>
    </div>
  );
};

