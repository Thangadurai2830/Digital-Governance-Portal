import React, { useState } from 'react';
import styled from 'styled-components';
import { PrimaryButton, SecondaryButton } from '../GovDesignSystem/Button';
import { InputField, SelectDropdown } from '../GovDesignSystem/Form';
import { useTheme } from '../../theme/ThemeProvider';
import { analytics } from '../../utils/analytics';

const FormContainer = styled.div<{ primaryColor: string }>`
  background: white;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  max-width: 600px;
  margin: 0 auto;

  h2 {
    color: ${(props: { primaryColor: string }) => props.primaryColor};
    margin-bottom: 20px;
  }
`;

const FormGroup = styled.div`
  margin-bottom: 20px;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #333;
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  font-family: inherit;
  resize: vertical;
  min-height: 120px;

  &:focus {
    outline: none;
    border-color: ${(props: { theme?: any }) => props.theme?.colors?.primary?.main || '#0066cc'};
  }
`;

const RatingContainer = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 8px;
`;

const StarButton = styled.button<{ active: boolean; primaryColor: string }>`
  background: none;
  border: none;
  font-size: 32px;
  cursor: pointer;
  color: ${(props: { active: boolean; primaryColor: string }) => (props.active ? props.primaryColor : '#ddd')};
  transition: color 0.2s;

  &:hover {
    color: ${(props: { active: boolean; primaryColor: string }) => props.primaryColor};
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  margin-top: 24px;
`;

interface FeedbackFormProps {
  onClose?: () => void;
  page?: string;
}

export const FeedbackForm: React.FC<FeedbackFormProps> = ({ onClose, page }) => {
  const { theme } = useTheme();
  const [formData, setFormData] = useState({
    type: 'improvement',
    category: 'functionality',
    title: '',
    description: '',
    rating: 0,
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await fetch(`${process.env.REACT_APP_API_URL || ''}/api/v1/feedback`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({
          ...formData,
          page: page || window.location.pathname,
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        analytics.trackFeedbackSubmit(formData.rating || 0, formData.type);
        
        // Reset form after 2 seconds
        setTimeout(() => {
          setSubmitted(false);
          setFormData({
            type: 'improvement',
            category: 'functionality',
            title: '',
            description: '',
            rating: 0,
          });
          if (onClose) onClose();
        }, 2000);
      } else {
        alert('Failed to submit feedback. Please try again.');
      }
    } catch (error) {
      console.error('Feedback submission error:', error);
      alert('An error occurred. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <FormContainer primaryColor={theme.colors.primary.main}>
        <h2>Thank You!</h2>
        <p>Your feedback has been submitted successfully. We appreciate your input!</p>
      </FormContainer>
    );
  }

  return (
    <FormContainer primaryColor={theme.colors.primary.main}>
      <h2>Share Your Feedback</h2>
      <form onSubmit={handleSubmit}>
        <FormGroup>
          <Label>Type</Label>
          <SelectDropdown
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
            options={[
              { value: 'improvement', label: 'Improvement Suggestion' },
              { value: 'feature', label: 'Feature Request' },
              { value: 'bug', label: 'Bug Report' },
              { value: 'complaint', label: 'Complaint' },
              { value: 'compliment', label: 'Compliment' },
            ]}
          />
        </FormGroup>

        <FormGroup>
          <Label>Category</Label>
          <SelectDropdown
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            options={[
              { value: 'functionality', label: 'Functionality' },
              { value: 'ui', label: 'User Interface' },
              { value: 'performance', label: 'Performance' },
              { value: 'security', label: 'Security' },
              { value: 'other', label: 'Other' },
            ]}
          />
        </FormGroup>

        <FormGroup>
          <Label>Title *</Label>
          <InputField
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="Brief title for your feedback"
            required
            minLength={5}
            maxLength={200}
          />
        </FormGroup>

        <FormGroup>
          <Label>Description *</Label>
          <TextArea
            value={formData.description}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Please provide detailed feedback..."
            required
            minLength={10}
            maxLength={5000}
          />
        </FormGroup>

        <FormGroup>
          <Label>Rating (Optional)</Label>
          <RatingContainer>
            {[1, 2, 3, 4, 5].map((star) => (
              <StarButton
                key={star}
                type="button"
                active={star <= (formData.rating || 0)}
                primaryColor={theme.colors.primary.main}
                onClick={() => setFormData({ ...formData, rating: star })}
              >
                ★
              </StarButton>
            ))}
          </RatingContainer>
        </FormGroup>

        <ButtonGroup>
          {onClose && (
            <SecondaryButton type="button" onClick={onClose}>
              Cancel
            </SecondaryButton>
          )}
          <PrimaryButton type="submit" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Submit Feedback'}
          </PrimaryButton>
        </ButtonGroup>
      </form>
    </FormContainer>
  );
};

