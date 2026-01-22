import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '../../theme/ThemeProvider';
import { AuthProvider } from '../../context/AuthContext';
import ApplicationForm from '../../pages/ApplicationForm';
import { serviceService } from '../../services/serviceService';
import { applicationService } from '../../services/applicationService';

// Mock services
jest.mock('../../services/serviceService');
jest.mock('../../services/applicationService');

const mockedServiceService = serviceService as jest.Mocked<typeof serviceService>;
const mockedApplicationService = applicationService as jest.Mocked<typeof applicationService>;

const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });

const renderWithProviders = (component: React.ReactElement) => {
  const queryClient = createTestQueryClient();
  return render(
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <BrowserRouter>{component}</BrowserRouter>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
};

// Mock useParams
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useParams: () => ({ serviceId: 'SRV-001' }),
  useNavigate: () => jest.fn(),
}));

describe('Application Submission Flow', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    // Mock service data
    mockedServiceService.getServiceDetails.mockResolvedValue({
      data: {
        service: {
          _id: '1',
          serviceId: 'SRV-001',
          name: 'Building Permit',
          department: 'Municipal Corporation',
          requiredDocuments: [
            { docName: 'Aadhaar Card', mandatory: true },
            { docName: 'Address Proof', mandatory: true },
          ],
        },
      },
    } as any);

    mockedServiceService.getApplicationForm.mockResolvedValue({
      data: {
        formSchema: [
          { name: 'propertyAddress', label: 'Property Address', type: 'text', required: true },
          { name: 'buildingType', label: 'Building Type', type: 'select', required: true, options: [
            { value: 'residential', label: 'Residential' },
            { value: 'commercial', label: 'Commercial' },
          ]},
        ],
      },
    } as any);

    // Mock application creation
    mockedApplicationService.createApplication.mockResolvedValue({
      data: {
        application: {
          _id: '1',
          applicationId: 'APP-001',
        },
      },
    } as any);

    mockedApplicationService.submitApplication.mockResolvedValue({
      data: {
        message: 'Application submitted',
      },
    } as any);
  });

  it('should complete application submission flow', async () => {
    renderWithProviders(<ApplicationForm />);

    // Wait for form to load
    await waitFor(() => {
      expect(screen.getByText(/application details/i)).toBeInTheDocument();
    });

    // Fill form fields
    const addressInput = screen.getByLabelText(/property address/i);
    fireEvent.change(addressInput, { target: { value: '123 Main Street' } });

    const buildingTypeSelect = screen.getByLabelText(/building type/i);
    fireEvent.change(buildingTypeSelect, { target: { value: 'residential' } });

    // Move to next step
    const nextButton = screen.getByRole('button', { name: /next.*documents/i });
    fireEvent.click(nextButton);

    // Wait for documents step
    await waitFor(() => {
      expect(screen.getByText(/required documents/i)).toBeInTheDocument();
    });

    // Move to review step
    const reviewButton = screen.getByRole('button', { name: /next.*review/i });
    fireEvent.click(reviewButton);

    // Wait for review step
    await waitFor(() => {
      expect(screen.getByText(/review.*submit/i)).toBeInTheDocument();
    });

    // Submit application
    const submitButton = screen.getByRole('button', { name: /submit application/i });
    fireEvent.click(submitButton);

    // Verify application was created and submitted
    await waitFor(() => {
      expect(mockedApplicationService.createApplication).toHaveBeenCalled();
      expect(mockedApplicationService.submitApplication).toHaveBeenCalled();
    });
  });
});

