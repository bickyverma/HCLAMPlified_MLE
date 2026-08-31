import { useQuery } from '@tanstack/react-query';
import { api } from '../api/api';
import type { RecommendationResponse, PersonalizedRecommendationResponse } from '../types';

export const useRecommendations = () => {
  return useQuery({
    queryKey: ['recommendations'],
    queryFn: async () => {
      const response = await api.get<RecommendationResponse>('/recommendations/');
      return response.data;
    },
  });
};

export const usePersonalizedRecommendation = (question: string) => {
  return useQuery({
    queryKey: ['personalized-recommendation', question],
    queryFn: async () => {
      if (!question) return null;
      const response = await api.post<PersonalizedRecommendationResponse>('/recommendations/ask', { question });
      return response.data;
    },
    enabled: !!question,
  });
};
