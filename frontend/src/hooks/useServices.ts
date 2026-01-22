import { useQuery } from '@tanstack/react-query';
import { serviceService } from '../services/serviceService';

export const useServices = () => {
  return useQuery({
    queryKey: ['services'],
    queryFn: () => serviceService.getAllServices(),
    select: (response) => response.data,
  });
};

export const useService = (serviceId: string) => {
  return useQuery({
    queryKey: ['service', serviceId],
    queryFn: () => serviceService.getServiceById(serviceId),
    select: (response) => response.data,
    enabled: !!serviceId,
  });
};

export const useApplicationForm = (serviceId: string) => {
  return useQuery({
    queryKey: ['application-form', serviceId],
    queryFn: () => serviceService.getApplicationFormSchema(serviceId),
    select: (response) => response.data,
    enabled: !!serviceId,
  });
};

