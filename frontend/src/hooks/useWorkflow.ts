import { useQuery } from '@tanstack/react-query';
import { workflowService } from '../services/workflowService';

export const useSLAStatus = (applicationId: string) => {
  return useQuery({
    queryKey: ['sla-status', applicationId],
    queryFn: () => workflowService.getSLAStatus(applicationId),
    select: (response) => response.data,
    enabled: !!applicationId,
    refetchInterval: 30000, // Refetch every 30 seconds
  });
};

export const useAuditTrail = (applicationId: string) => {
  return useQuery({
    queryKey: ['audit-trail', applicationId],
    queryFn: () => workflowService.getApplicationAuditTrail(applicationId),
    select: (response) => response.data,
    enabled: !!applicationId,
  });
};

