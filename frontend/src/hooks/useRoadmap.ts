import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../api/api';
import type { Roadmap } from '../types';
import { toast } from 'sonner';

export const useRoadmaps = () => {
  return useQuery({
    queryKey: ['roadmaps'],
    queryFn: async () => {
      const response = await api.get<Roadmap[]>('/roadmap/');
      return response.data;
    },
  });
};

export const useGenerateRoadmap = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const response = await api.post<Roadmap>('/roadmap/generate');
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['roadmaps'] });
      toast.success('Roadmap generated successfully');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.detail || 'Failed to generate roadmap');
    },
  });
};
