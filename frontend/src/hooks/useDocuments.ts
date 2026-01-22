import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { userService } from '../services/userService';
import { documentService } from '../services/documentService';

export const useDocuments = () => {
  return useQuery({
    queryKey: ['documents'],
    queryFn: () => userService.listDocuments(),
    select: (response) => response.data,
  });
};

export const useUploadDocument = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ file, name, issuer }: { file: File; name?: string; issuer?: string }) =>
      userService.uploadDocument(file, name, issuer),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['documents'] });
    },
  });
};

export const useDeleteDocument = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (documentId: string) => userService.deleteDocument(documentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['documents'] });
    },
  });
};

export const useVerifyDocument = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (documentId: string) => documentService.initiateVerification(documentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['documents'] });
    },
  });
};

export const useExtractOCRData = () => {
  return useMutation({
    mutationFn: (documentId: string) => documentService.extractDocumentData(documentId),
  });
};

export const useFormTemplates = (serviceId?: string) => {
  return useQuery({
    queryKey: ['form-templates', serviceId],
    queryFn: () => documentService.getFormTemplates(serviceId),
    select: (response) => response.data,
    enabled: !!serviceId,
  });
};

