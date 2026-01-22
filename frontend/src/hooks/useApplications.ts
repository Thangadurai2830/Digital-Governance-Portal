import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { applicationService, CreateApplicationData } from '../services/applicationService';

export const useApplications = (status?: string, serviceType?: string) => {
  return useQuery({
    queryKey: ['applications', status, serviceType],
    queryFn: () => applicationService.getUserApplications(status, serviceType),
    select: (response) => response.data,
  });
};

export const useApplication = (applicationId: string) => {
  return useQuery({
    queryKey: ['application', applicationId],
    queryFn: () => applicationService.getApplicationById(applicationId),
    select: (response) => response.data,
    enabled: !!applicationId,
  });
};

export const useApplicationStatus = (applicationId: string) => {
  return useQuery({
    queryKey: ['application-status', applicationId],
    queryFn: () => applicationService.getApplicationStatus(applicationId),
    select: (response) => response.data,
    enabled: !!applicationId,
    refetchInterval: 30000, // Refetch every 30 seconds
  });
};

export const useCreateApplication = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateApplicationData) => applicationService.createApplication(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] });
    },
  });
};

export const useSubmitApplication = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (applicationId: string) => applicationService.submitApplication(applicationId),
    onSuccess: (_, applicationId) => {
      queryClient.invalidateQueries({ queryKey: ['applications'] });
      queryClient.invalidateQueries({ queryKey: ['application', applicationId] });
      queryClient.invalidateQueries({ queryKey: ['application-status', applicationId] });
    },
  });
};

export const useAttachDocuments = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ applicationId, documentIds }: { applicationId: string; documentIds: string[] }) =>
      applicationService.attachDocuments(applicationId, documentIds),
    onSuccess: (_, { applicationId }) => {
      queryClient.invalidateQueries({ queryKey: ['application', applicationId] });
    },
  });
};

export const useInitiatePayment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ applicationId, paymentMethod }: { applicationId: string; paymentMethod?: string }) =>
      applicationService.initiatePayment(applicationId, paymentMethod),
    onSuccess: (_, { applicationId }) => {
      queryClient.invalidateQueries({ queryKey: ['application', applicationId] });
      queryClient.invalidateQueries({ queryKey: ['application-status', applicationId] });
    },
  });
};

