import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTheme } from '../theme/ThemeProvider';
import { useLanguage } from '../context/LanguageContext';
import {
  Header,
  Footer,
  PrimaryButton,
  SecondaryButton,
  InputField,
  SelectDropdown,
  FileUpload,
  AlertBanner,
} from '../components/GovDesignSystem';
import { useService, useApplicationForm } from '../hooks/useServices';
import { useCreateApplication, useSubmitApplication } from '../hooks/useApplications';
import { useDraft } from '../hooks/useDraft';
import type { FormSchema } from '../services/serviceService';
import { ScrollToTop } from '../components/ScrollToTop';
import { EnhancedDocumentUpload, DocumentFile } from '../components/DocumentUpload';
import { TermsDeclaration } from '../components/TermsDeclaration';
import { PaymentGateway, PaymentDetails } from '../components/Payment';
import { SimpleCaptcha } from '../components/Captcha';

type FormField = {
  name: string;
  label: string;
  type: string;
  required: boolean;
  readOnly?: boolean;
  description?: string;
  value?: string;
  placeholder?: string;
  options?: Array<{ value: string; label: string }>;
  validation?: {
    pattern?: string;
    min?: number;
    max?: number;
  };
  documents?: Array<{
    name: string;
    label: string;
    mandatory: boolean;
    description?: string;
  }>;
};

const ApplicationForm: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const { serviceId } = useParams<{ serviceId: string }>();
  const navigate = useNavigate();
  const { data: serviceData, isLoading: serviceLoading } = useService(serviceId || '');
  const { data: formDataResponse, isLoading: formLoading } = useApplicationForm(serviceId || '');
  const createApplication = useCreateApplication();
  const submitApplication = useSubmitApplication();
  const { draft, clearDraft, autoSave } = useDraft(serviceId || '');

  const service = serviceData?.service;
  const formSchemaData = formDataResponse?.formSchema as FormSchema | undefined;
  const formSchema = formSchemaData?.fields || [];

  const [formData, setFormData] = useState<{ [key: string]: any }>({});
  const [documents, setDocuments] = useState<DocumentFile[]>([]);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [paymentDetails, setPaymentDetails] = useState<PaymentDetails | null>(null);
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const isInitialized = useRef(false);

  const loading = serviceLoading || formLoading;

  // Reset initialization when serviceId changes
  useEffect(() => {
    isInitialized.current = false;
    setFormData({});
  }, [serviceId]);

  // Initialize form data from schema or draft
  useEffect(() => {
    if (formSchema.length > 0 && !isInitialized.current) {
      if (draft?.formData) {
        setFormData(draft.formData);
      } else {
        const initialData: { [key: string]: any } = {};
        formSchema.forEach((field: FormField) => {
          initialData[field.name] = '';
        });
        setFormData(initialData);
      }
      isInitialized.current = true;
    }
  }, [formSchema, draft]);

  // Auto-save draft
  useEffect(() => {
    if (Object.keys(formData).length > 0 && !submitting) {
      const cleanup = autoSave(formData, documents.length);
      return cleanup;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData, documents.length, submitting]);

  const validateField = (name: string, value: any, field: FormField): string | null => {
    if (field.required && !value) {
      return `${field.label} is required`;
    }

    if (field.validation) {
      if (field.validation.pattern && value) {
        const regex = new RegExp(field.validation.pattern);
        if (!regex.test(value)) {
          return `Invalid ${field.label}`;
        }
      }
      if (field.validation.min !== undefined && value && value.length < field.validation.min) {
        return `${field.label} must be at least ${field.validation.min} characters`;
      }
      if (field.validation.max !== undefined && value && value.length > field.validation.max) {
        return `${field.label} must be at most ${field.validation.max} characters`;
      }
    }

    return null;
  };

  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    formSchema.forEach((field: FormField) => {
      const error = validateField(field.name, formData[field.name], field);
      if (error) {
        newErrors[field.name] = error;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFieldChange = (name: string, value: any) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Check required documents
    if (service?.requiredDocuments) {
      const requiredDocs = service.requiredDocuments.filter((doc: any) => doc.mandatory);
      const attachedDocs = documents.length;
      if (attachedDocs < requiredDocs.length) {
        setErrors({
          documents: `Please attach all required documents (${requiredDocs.length} required)`,
        });
        return;
      }
    }

    setSubmitting(true);

    try {
      // Create application
      const appResponse = await createApplication.mutateAsync({
        serviceId: serviceId!,
        additionalInfo: JSON.stringify(formData),
      });

      // Attach documents if any
      if (documents.length > 0) {
        // In production, upload documents first, then attach
        // For now, we'll just create the application
      }

      // Submit application
      await submitApplication.mutateAsync(appResponse.data.application.applicationId);

      // Clear draft after successful submission
      clearDraft();

      navigate(`/applications/${appResponse.data.application.applicationId}`, {
        state: { message: 'Application submitted successfully!' },
      });
    } catch (error: any) {
      setErrors({
        submit: error.message || 'Failed to submit application',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const totalSteps = 5; // Form, Documents, Terms, Payment, Review & Submit
  const progress = (currentStep / totalSteps) * 100;

  const containerStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
  };

  const mainStyles: React.CSSProperties = {
    flex: 1,
    padding: theme.spacing.xl,
    maxWidth: '900px',
    margin: '0 auto',
    width: '100%',
  };

  const progressBarStyles: React.CSSProperties = {
    width: '100%',
    height: '8px',
    backgroundColor: theme.colors.neutral.gray200,
    borderRadius: theme.borderRadius.full,
    marginBottom: theme.spacing.xl,
    overflow: 'hidden',
  };

  const progressFillStyles: React.CSSProperties = {
    height: '100%',
    backgroundColor: theme.colors.primary.main,
    transition: theme.transitions.normal,
    width: `${progress}%`,
  };

  const formStyles: React.CSSProperties = {
    backgroundColor: theme.colors.background.default,
    padding: theme.spacing.xl,
    borderRadius: theme.borderRadius.lg,
    boxShadow: theme.shadows.md,
  };

  const stepIndicatorStyles: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.xl,
    padding: `0 ${theme.spacing.lg}`,
  };

  const stepStyles = (step: number): React.CSSProperties => ({
    flex: 1,
    textAlign: 'center',
    padding: theme.spacing.md,
    color: step <= currentStep ? theme.colors.primary.main : theme.colors.text.secondary,
    fontFamily: theme.typography.fontFamily.primary,
    fontSize: theme.typography.fontSize.sm,
    fontWeight: step === currentStep ? theme.typography.fontWeight.bold : theme.typography.fontWeight.normal,
    borderBottom: step === currentStep ? `3px solid ${theme.colors.primary.main}` : `3px solid transparent`,
  });

  if (loading) {
    return (
      <div style={containerStyles}>
        <Header />
        <main style={mainStyles}>
          <div style={{ textAlign: 'center', padding: theme.spacing['3xl'] }}>
            <p style={{ color: theme.colors.text.secondary }}>{t('services.loading')}</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div style={containerStyles}>
      <Header />
      <main style={mainStyles}>
        <div style={{ marginBottom: theme.spacing.xl }}>
          <h1
            style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize['2xl'],
              fontWeight: theme.typography.fontWeight.bold,
              color: theme.colors.text.primary,
              marginBottom: theme.spacing.sm,
            }}
          >
            {service?.name || 'Application Form'}
          </h1>
          <p
            style={{
              fontFamily: theme.typography.fontFamily.primary,
              fontSize: theme.typography.fontSize.base,
              color: theme.colors.text.secondary,
            }}
          >
            {service?.department}
          </p>
        </div>

        {/* Progress Bar */}
        <div style={progressBarStyles}>
          <div style={progressFillStyles} />
        </div>

        {/* Step Indicator */}
        <div style={stepIndicatorStyles}>
          <div style={stepStyles(1)}>1. Form Details</div>
          <div style={stepStyles(2)}>2. Documents</div>
          <div style={stepStyles(3)}>3. Terms & Declaration</div>
          <div style={stepStyles(4)}>4. Payment</div>
          <div style={stepStyles(5)}>5. Review & Submit</div>
        </div>

        {errors.submit && (
          <AlertBanner type="error" message={errors.submit} dismissible onDismiss={() => setErrors({})} />
        )}

        {draft && (
          <AlertBanner
            type="info"
            message={`Draft saved at ${new Date(draft.timestamp).toLocaleTimeString()}`}
            dismissible
            onDismiss={() => { }}
          />
        )}

        <form onSubmit={handleSubmit} style={formStyles}>
          {/* Step 1: Form Details */}
          {/* {t('applicationForm.step1')} */}
          {currentStep === 1 && (
            <div>
              <h2
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.xl,
                  fontWeight: theme.typography.fontWeight.bold,
                  marginBottom: theme.spacing.lg,
                  color: theme.colors.text.primary,
                }}
              >
                Application Details
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing.lg }}>
                {formSchema.map((field: FormField) => (
                  <div key={field.name}>
                    {field.type === 'select' ? (
                      <SelectDropdown
                        label={field.label}
                        options={field.options || []}
                        value={formData[field.name] || ''}
                        onChange={(e) => handleFieldChange(field.name, e.target.value)}
                        required={field.required}
                        error={errors[field.name]}
                        fullWidth
                      />
                    ) : field.type === 'textarea' ? (
                      <div>
                        <label
                          style={{
                            display: 'block',
                            marginBottom: theme.spacing.xs,
                            fontFamily: theme.typography.fontFamily.primary,
                            fontSize: theme.typography.fontSize.sm,
                            fontWeight: theme.typography.fontWeight.medium,
                            color: theme.colors.text.primary,
                          }}
                        >
                          {field.label}
                          {field.required && <span style={{ color: theme.colors.status.error }}> *</span>}
                        </label>
                        <textarea
                          value={formData[field.name] || ''}
                          onChange={(e) => handleFieldChange(field.name, e.target.value)}
                          required={field.required}
                          rows={4}
                          style={{
                            width: '100%',
                            padding: theme.spacing.md,
                            fontFamily: theme.typography.fontFamily.primary,
                            fontSize: theme.typography.fontSize.base,
                            border: `1px solid ${errors[field.name] ? theme.colors.status.error : theme.colors.border.default}`,
                            borderRadius: theme.borderRadius.md,
                            outline: 'none',
                          }}
                        />
                        {errors[field.name] && (
                          <span
                            style={{
                              fontFamily: theme.typography.fontFamily.primary,
                              fontSize: theme.typography.fontSize.xs,
                              color: theme.colors.status.error,
                              marginTop: theme.spacing.xs,
                              display: 'block',
                            }}
                          >
                            {errors[field.name]}
                          </span>
                        )}
                      </div>
                    ) : (
                      <InputField
                        label={field.label}
                        type={field.type}
                        value={formData[field.name] || ''}
                        onChange={(e) => handleFieldChange(field.name, e.target.value)}
                        required={field.required}
                        error={errors[field.name]}
                        fullWidth
                      />
                    )}
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: theme.spacing.md, marginTop: theme.spacing.xl, justifyContent: 'flex-end' }}>
                <SecondaryButton type="button" onClick={() => navigate('/services')}>
                  Cancel
                </SecondaryButton>
                <PrimaryButton type="button" onClick={() => setCurrentStep(2)}>
                  Next: Documents →
                </PrimaryButton>
              </div>
            </div>
          )}

          {/* Step 2: Documents */}
          {/* {t('applicationForm.step2')} */}
          {currentStep === 2 && (
            <div>
              <h2
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.xl,
                  fontWeight: theme.typography.fontWeight.bold,
                  marginBottom: theme.spacing.lg,
                  color: theme.colors.text.primary,
                }}
              >
                {t('applicationForm.step2')}
              </h2>
              {service?.requiredDocuments && (
                <div style={{ marginBottom: theme.spacing.lg }}>
                  <h3
                    style={{
                      fontFamily: theme.typography.fontFamily.primary,
                      fontSize: theme.typography.fontSize.base,
                      fontWeight: theme.typography.fontWeight.semibold,
                      marginBottom: theme.spacing.md,
                      color: theme.colors.text.primary,
                    }}
                  >
                    {t('applicationForm.required')}:
                  </h3>
                  <ul style={{ paddingLeft: theme.spacing.xl, marginBottom: theme.spacing.lg }}>
                    {service.requiredDocuments
                      .filter((doc: any) => doc.mandatory)
                      .map((doc: any, index: number) => (
                        <li
                          key={index}
                          style={{
                            fontFamily: theme.typography.fontFamily.primary,
                            fontSize: theme.typography.fontSize.base,
                            color: theme.colors.text.primary,
                            marginBottom: theme.spacing.xs,
                          }}
                        >
                          {doc.docName}
                        </li>
                      ))}
                  </ul>
                </div>
              )}
              <EnhancedDocumentUpload
                label="Upload Required Documents"
                description="Upload clear, readable copies of all mandatory documents. Accepted formats: PDF, JPG, JPEG, PNG (Max 5MB per file)"
                acceptedFormats={['.pdf', '.jpg', '.jpeg', '.png']}
                maxSizeMB={5}
                maxFiles={10}
                documents={documents}
                onDocumentsChange={setDocuments}
                required
              />
              <div style={{ display: 'flex', gap: theme.spacing.md, marginTop: theme.spacing.xl, justifyContent: 'flex-end' }}>
                <SecondaryButton type="button" onClick={() => setCurrentStep(1)}>
                  ← Back
                </SecondaryButton>
                <PrimaryButton
                  type="button"
                  onClick={() => {
                    if (service?.requiredDocuments) {
                      const mandatoryDocs = service.requiredDocuments.filter((doc: any) => doc.mandatory);
                      if (documents.length < mandatoryDocs.length) {
                        setErrors({ documents: `Please upload all ${mandatoryDocs.length} mandatory documents` });
                        return;
                      }
                    }
                    setCurrentStep(3);
                  }}
                  disabled={documents.length === 0}
                >
                  Next: Terms & Declaration →
                </PrimaryButton>
              </div>
            </div>
          )}

          {/* Step 3: Terms & Declaration */}
          {currentStep === 3 && (
            <div>
              <TermsDeclaration
                serviceName={service?.name || 'Government Service'}
                onAccept={setTermsAccepted}
              />
              <div style={{ display: 'flex', gap: theme.spacing.md, marginTop: theme.spacing.xl, justifyContent: 'flex-end' }}>
                <SecondaryButton type="button" onClick={() => setCurrentStep(2)}>
                  ← Back
                </SecondaryButton>
                <PrimaryButton
                  type="button"
                  onClick={() => setCurrentStep(4)}
                  disabled={!termsAccepted}
                >
                  Next: Payment →
                </PrimaryButton>
              </div>
            </div>
          )}

          {/* Step 4: Payment */}
          {currentStep === 4 && (
            <div>
              <h2
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.xl,
                  fontWeight: theme.typography.fontWeight.bold,
                  marginBottom: theme.spacing.lg,
                  color: theme.colors.text.primary,
                }}
              >
                Payment
              </h2>
              {service?.fees?.amount && service.fees.amount > 0 ? (
                <PaymentGateway
                  amount={service.fees.amount}
                  serviceName={service.name}
                  onPaymentSuccess={(details) => {
                    setPaymentDetails(details);
                    setCurrentStep(5);
                  }}
                  onCancel={() => setCurrentStep(3)}
                />
              ) : (
                <div>
                  <div
                    style={{
                      padding: theme.spacing.xl,
                      backgroundColor: `${theme.colors.status.success}10`,
                      borderRadius: theme.borderRadius.lg,
                      border: `2px solid ${theme.colors.status.success}`,
                      marginBottom: theme.spacing.xl,
                      textAlign: 'center',
                    }}
                  >
                    <div style={{ fontSize: '48px', marginBottom: theme.spacing.md }}>✅</div>
                    <h3
                      style={{
                        fontFamily: theme.typography.fontFamily.primary,
                        fontSize: theme.typography.fontSize.xl,
                        fontWeight: theme.typography.fontWeight.bold,
                        color: theme.colors.status.success,
                        marginBottom: theme.spacing.sm,
                      }}
                    >
                      No Payment Required
                    </h3>
                    <p
                      style={{
                        fontFamily: theme.typography.fontFamily.primary,
                        fontSize: theme.typography.fontSize.base,
                        color: theme.colors.text.secondary,
                        margin: 0,
                      }}
                    >
                      This service is free of charge. You may proceed to the next step.
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: theme.spacing.md, justifyContent: 'flex-end' }}>
                    <SecondaryButton type="button" onClick={() => setCurrentStep(3)}>
                      ← Back
                    </SecondaryButton>
                    <PrimaryButton type="button" onClick={() => setCurrentStep(5)}>
                      Next: Review & Submit →
                    </PrimaryButton>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 5: Review & Submit */}
          {currentStep === 5 && (
            <div>
              <h2
                style={{
                  fontFamily: theme.typography.fontFamily.primary,
                  fontSize: theme.typography.fontSize.xl,
                  fontWeight: theme.typography.fontWeight.bold,
                  marginBottom: theme.spacing.lg,
                  color: theme.colors.text.primary,
                }}
              >
                {t('applicationForm.reviewTitle')}
              </h2>
              <div
                style={{
                  padding: theme.spacing.lg,
                  backgroundColor: theme.colors.background.paper,
                  borderRadius: theme.borderRadius.md,
                  marginBottom: theme.spacing.lg,
                }}
              >
                <h3
                  style={{
                    fontFamily: theme.typography.fontFamily.primary,
                    fontSize: theme.typography.fontSize.base,
                    fontWeight: theme.typography.fontWeight.semibold,
                    marginBottom: theme.spacing.md,
                    color: theme.colors.text.primary,
                  }}
                >
                  Application Summary
                </h3>
                {Object.entries(formData).map(([key, value]) => {
                  const field = formSchema.find((f: FormField) => f.name === key);
                  if (!field || !value) return null;
                  return (
                    <div key={key} style={{ marginBottom: theme.spacing.sm }}>
                      <strong
                        style={{
                          fontFamily: theme.typography.fontFamily.primary,
                          fontSize: theme.typography.fontSize.sm,
                          color: theme.colors.text.secondary,
                        }}
                      >
                        {field.label}:
                      </strong>{' '}
                      <span
                        style={{
                          fontFamily: theme.typography.fontFamily.primary,
                          fontSize: theme.typography.fontSize.sm,
                          color: theme.colors.text.primary,
                        }}
                      >
                        {value}
                      </span>
                    </div>
                  );
                })}
                <div style={{ marginTop: theme.spacing.md }}>
                  <strong
                    style={{
                      fontFamily: theme.typography.fontFamily.primary,
                      fontSize: theme.typography.fontSize.sm,
                      color: theme.colors.text.secondary,
                    }}
                  >
                    Documents:
                  </strong>{' '}
                  <span
                    style={{
                      fontFamily: theme.typography.fontFamily.primary,
                      fontSize: theme.typography.fontSize.sm,
                      color: theme.colors.text.primary,
                    }}
                  >
                    {documents.length} file(s) attached
                  </span>
                </div>
                {paymentDetails && (
                  <div style={{ marginTop: theme.spacing.md }}>
                    <strong
                      style={{
                        fontFamily: theme.typography.fontFamily.primary,
                        fontSize: theme.typography.fontSize.sm,
                        color: theme.colors.text.secondary,
                      }}
                    >
                      Payment Status:
                    </strong>{' '}
                    <span
                      style={{
                        fontFamily: theme.typography.fontFamily.primary,
                        fontSize: theme.typography.fontSize.sm,
                        color: theme.colors.status.success,
                        fontWeight: theme.typography.fontWeight.semibold,
                      }}
                    >
                      ✅ Paid - ₹{paymentDetails.amount.toLocaleString('en-IN')} via {paymentDetails.method.toUpperCase()}
                    </span>
                    <br />
                    <span
                      style={{
                        fontFamily: theme.typography.fontFamily.primary,
                        fontSize: theme.typography.fontSize.xs,
                        color: theme.colors.text.secondary,
                      }}
                    >
                      Transaction ID: {paymentDetails.transactionId}
                    </span>
                  </div>
                )}
              </div>

              {/* CAPTCHA Verification */}
              <div style={{ marginTop: theme.spacing['2xl'], marginBottom: theme.spacing.xl }}>
                <SimpleCaptcha
                  onVerify={setCaptchaVerified}
                />
              </div>

              {/* Important Notice */}
              <div
                style={{
                  padding: theme.spacing.lg,
                  backgroundColor: `${theme.colors.status.warning}10`,
                  borderRadius: theme.borderRadius.lg,
                  border: `2px solid ${theme.colors.status.warning}`,
                  marginBottom: theme.spacing.xl,
                }}
              >
                <p
                  style={{
                    fontFamily: theme.typography.fontFamily.primary,
                    fontSize: theme.typography.fontSize.sm,
                    color: theme.colors.text.primary,
                    margin: 0,
                    lineHeight: theme.typography.lineHeight.relaxed,
                  }}
                >
                  <strong>⚠️ Important:</strong> By submitting this application, you confirm that all information provided is true and accurate. Submission of false information is a punishable offense under Indian law.
                </p>
              </div>

              <div style={{ display: 'flex', gap: theme.spacing.md, marginTop: theme.spacing.xl, justifyContent: 'flex-end' }}>
                <SecondaryButton type="button" onClick={() => setCurrentStep(4)}>
                  ← Back
                </SecondaryButton>
                <PrimaryButton
                  type="submit"
                  isLoading={submitting}
                  disabled={submitting || !captchaVerified}
                >
                  {submitting ? '⏳ Submitting Application...' : '✓ Submit Application'}
                </PrimaryButton>
              </div>
            </div>
          )}
        </form>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default ApplicationForm;

