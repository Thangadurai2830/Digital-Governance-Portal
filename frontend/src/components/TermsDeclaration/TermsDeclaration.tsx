import React, { useState } from 'react';
import { useTheme } from '../../theme/ThemeProvider';

export interface TermsDeclarationProps {
  serviceName: string;
  onAccept: (accepted: boolean) => void;
}

export const TermsDeclaration: React.FC<TermsDeclarationProps> = ({ serviceName, onAccept }) => {
  const { theme } = useTheme();
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [agreedDeclaration, setAgreedDeclaration] = useState(false);

  const handleTermsChange = (checked: boolean) => {
    setAgreedTerms(checked);
    onAccept(checked && agreedDeclaration);
  };

  const handleDeclarationChange = (checked: boolean) => {
    setAgreedDeclaration(checked);
    onAccept(agreedTerms && checked);
  };

  const containerStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.xl,
  };

  const sectionStyles: React.CSSProperties = {
    padding: theme.spacing.xl,
    backgroundColor: theme.colors.background.paper,
    borderRadius: theme.borderRadius.lg,
    border: `2px solid ${theme.colors.border.default}`,
  };

  const titleStyles: React.CSSProperties = {
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.lg,
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.sm,
  };

  const contentBoxStyles: React.CSSProperties = {
    maxHeight: '300px',
    overflowY: 'auto',
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.background.default,
    borderRadius: theme.borderRadius.md,
    border: `1px solid ${theme.colors.border.light}`,
    marginBottom: theme.spacing.lg,
  };

  const checkboxContainerStyles: React.CSSProperties = {
    display: 'flex',
    alignItems: 'flex-start',
    gap: theme.spacing.md,
    padding: theme.spacing.md,
    backgroundColor: `${theme.colors.primary.light}05`,
    borderRadius: theme.borderRadius.md,
    border: `2px solid ${theme.colors.primary.light}40`,
    cursor: 'pointer',
    transition: theme.transitions.fast,
  };

  const checkboxStyles: React.CSSProperties = {
    width: '24px',
    height: '24px',
    cursor: 'pointer',
    accentColor: theme.colors.primary.main,
    marginTop: '2px',
  };

  return (
    <div style={containerStyles}>
      {/* Terms and Conditions */}
      <div style={sectionStyles}>
        <h2 style={titleStyles}>
          <span style={{ fontSize: '28px' }}>📜</span>
          Terms and Conditions
        </h2>

        <div style={contentBoxStyles}>
          <h3
            style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.base,
              fontWeight: theme.typography.fontWeight.semibold,
              color: theme.colors.text.primary,
              marginBottom: theme.spacing.md,
            }}
          >
            Please read the following terms and conditions carefully:
          </h3>

          <ol
            style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.sm,
              color: theme.colors.text.secondary,
              lineHeight: theme.typography.lineHeight.relaxed,
              paddingLeft: theme.spacing.xl,
            }}
          >
            <li style={{ marginBottom: theme.spacing.sm }}>
              <strong>Application Validity:</strong> This application for {serviceName} is valid for a period of 90 days from the date of submission.
            </li>
            <li style={{ marginBottom: theme.spacing.sm }}>
              <strong>Information Accuracy:</strong> I/We confirm that all information provided in this application is accurate, complete, and up-to-date. Any false or misleading information may result in rejection or cancellation of the application.
            </li>
            <li style={{ marginBottom: theme.spacing.sm }}>
              <strong>Document Authenticity:</strong> All documents uploaded are genuine and belong to the applicant. Submission of forged or fraudulent documents is a punishable offense under Indian law.
            </li>
            <li style={{ marginBottom: theme.spacing.sm }}>
              <strong>Processing Time:</strong> The processing time mentioned is indicative and may vary depending on verification requirements and document completeness.
            </li>
            <li style={{ marginBottom: theme.spacing.sm }}>
              <strong>Fees:</strong> All fees paid are non-refundable except in cases of portal errors or duplicate payments. Service fees are subject to government regulations.
            </li>
            <li style={{ marginBottom: theme.spacing.sm }}>
              <strong>Communication:</strong> All official communications will be sent to the registered email and mobile number. It is the applicant's responsibility to check regularly.
            </li>
            <li style={{ marginBottom: theme.spacing.sm }}>
              <strong>Compliance:</strong> The applicant must comply with all applicable laws, rules, and regulations related to {serviceName}.
            </li>
            <li style={{ marginBottom: theme.spacing.sm }}>
              <strong>Inspection Rights:</strong> Government authorities reserve the right to inspect premises and verify documents at any time during and after the application process.
            </li>
            <li style={{ marginBottom: theme.spacing.sm }}>
              <strong>Amendments:</strong> These terms and conditions are subject to change as per government notifications. Applicants will be notified of any significant changes.
            </li>
            <li style={{ marginBottom: theme.spacing.sm }}>
              <strong>Dispute Resolution:</strong> Any disputes arising from this application will be subject to the jurisdiction of courts in the respective state/territory.
            </li>
          </ol>

          <div
            style={{
              marginTop: theme.spacing.lg,
              padding: theme.spacing.md,
              backgroundColor: `${theme.colors.status.warning}10`,
              borderRadius: theme.borderRadius.sm,
              borderLeft: `4px solid ${theme.colors.status.warning}`,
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
              <strong>⚠️ Important:</strong> Violation of any terms may result in immediate rejection of the application and legal action as per applicable laws.
            </p>
          </div>
        </div>

        <div
          style={checkboxContainerStyles}
          onClick={() => handleTermsChange(!agreedTerms)}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = `${theme.colors.primary.light}10`;
            e.currentTarget.style.borderColor = theme.colors.primary.main;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = `${theme.colors.primary.light}05`;
            e.currentTarget.style.borderColor = `${theme.colors.primary.light}40`;
          }}
        >
          <input
            type="checkbox"
            checked={agreedTerms}
            onChange={(e) => handleTermsChange(e.target.checked)}
            style={checkboxStyles}
            onClick={(e) => e.stopPropagation()}
          />
          <label
            style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.sm,
              fontWeight: theme.typography.fontWeight.semibold,
              color: theme.colors.text.primary,
              cursor: 'pointer',
              userSelect: 'none',
            }}
          >
            <span style={{ color: theme.colors.status.error }}>* </span>
            I have read and agree to all the terms and conditions mentioned above
          </label>
        </div>
      </div>

      {/* Declaration */}
      <div style={sectionStyles}>
        <h2 style={titleStyles}>
          <span style={{ fontSize: '28px' }}>✍️</span>
          Declaration
        </h2>

        <div style={contentBoxStyles}>
          <div
            style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.sm,
              color: theme.colors.text.secondary,
              lineHeight: theme.typography.lineHeight.relaxed,
            }}
          >
            <p style={{ marginBottom: theme.spacing.md }}>
              <strong style={{ color: theme.colors.text.primary }}>I hereby declare that:</strong>
            </p>

            <ul style={{ paddingLeft: theme.spacing.xl, margin: 0 }}>
              <li style={{ marginBottom: theme.spacing.sm }}>
                All information provided in this application for <strong>{serviceName}</strong> is true, correct, and complete to the best of my knowledge.
              </li>
              <li style={{ marginBottom: theme.spacing.sm }}>
                I understand that providing false or misleading information is a criminal offense under Section 177, 191, and 193 of the Indian Penal Code and may result in rejection of my application and legal action.
              </li>
              <li style={{ marginBottom: theme.spacing.sm }}>
                All documents uploaded are genuine, self-attested, and belong to me/the applicant.
              </li>
              <li style={{ marginBottom: theme.spacing.sm }}>
                I authorize the concerned department to verify the information and documents provided through any means deemed necessary.
              </li>
              <li style={{ marginBottom: theme.spacing.sm }}>
                I understand that the granting of {serviceName} is subject to verification and compliance with all applicable laws and regulations.
              </li>
              <li style={{ marginBottom: theme.spacing.sm }}>
                I will comply with all conditions stipulated by the issuing authority and will use the service for legitimate purposes only.
              </li>
              <li style={{ marginBottom: theme.spacing.sm }}>
                I understand that any violation of terms or misuse may result in cancellation/revocation of the service and legal consequences.
              </li>
              <li style={{ marginBottom: theme.spacing.sm }}>
                I consent to receive communications from the government department via email, SMS, and other electronic means regarding this application.
              </li>
            </ul>

            <div
              style={{
                marginTop: theme.spacing.lg,
                padding: theme.spacing.md,
                backgroundColor: `${theme.colors.status.info}10`,
                borderRadius: theme.borderRadius.sm,
                borderLeft: `4px solid ${theme.colors.status.info}`,
              }}
            >
              <p
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.xs,
                  color: theme.colors.text.primary,
                  margin: 0,
                  fontStyle: 'italic',
                }}
              >
                <strong>Legal Notice:</strong> This declaration is legally binding. By accepting, you acknowledge that you have read, understood, and agree to be bound by this declaration. The government reserves the right to take legal action for any false declarations or misrepresentation of facts.
              </p>
            </div>
          </div>
        </div>

        <div
          style={checkboxContainerStyles}
          onClick={() => handleDeclarationChange(!agreedDeclaration)}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = `${theme.colors.primary.light}10`;
            e.currentTarget.style.borderColor = theme.colors.primary.main;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = `${theme.colors.primary.light}05`;
            e.currentTarget.style.borderColor = `${theme.colors.primary.light}40`;
          }}
        >
          <input
            type="checkbox"
            checked={agreedDeclaration}
            onChange={(e) => handleDeclarationChange(e.target.checked)}
            style={checkboxStyles}
            onClick={(e) => e.stopPropagation()}
          />
          <label
            style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.sm,
              fontWeight: theme.typography.fontWeight.semibold,
              color: theme.colors.text.primary,
              cursor: 'pointer',
              userSelect: 'none',
            }}
          >
            <span style={{ color: theme.colors.status.error }}>* </span>
            I accept and agree to the above declaration. I understand this is legally binding and equivalent to my physical signature.
          </label>
        </div>
      </div>

      {/* Status Indicator */}
      {agreedTerms && agreedDeclaration && (
        <div
          style={{
            padding: theme.spacing.lg,
            backgroundColor: `${theme.colors.status.success}10`,
            borderRadius: theme.borderRadius.lg,
            border: `2px solid ${theme.colors.status.success}`,
            textAlign: 'center',
          }}
        >
          <p
            style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.base,
              fontWeight: theme.typography.fontWeight.semibold,
              color: theme.colors.status.success,
              margin: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: theme.spacing.sm,
            }}
          >
            <span style={{ fontSize: '24px' }}>✅</span>
            All required declarations accepted. You may proceed to the next step.
          </p>
        </div>
      )}
    </div>
  );
};

