import { useMutation } from '@tanstack/react-query';
import { api } from '../api/api';
import { useAuth as useAuthContext } from '../context/AuthContext';
import type { AuthResponse } from '../types';
import { toast } from 'sonner';

export const useLogin = () => {
  const { login } = useAuthContext();

  return useMutation({
    mutationFn: async (data: { email: string; password: string }) => {
      const response = await api.post<AuthResponse>('/auth/login', data);
      
      // Need to fetch user profile since /login only returns token
      // Wait, backend /login doesn't return user, but /auth/me isn't in auth.py.
      // Let's decode or fetch it if needed, or assume we fetch profile later.
      // For now, let's just use email as name until profile is fetched.
      return response.data;
    },
    onSuccess: (data, variables) => {
      // Mock user object since API only returns token
      const user = { id: 0, name: variables.email.split('@')[0], email: variables.email };
      login(data.access_token, user);
      toast.success('Login successful');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.detail || 'Login failed');
    },
  });
};

export const useRegister = () => {
  return useMutation({
    mutationFn: async (data: { name: string; email: string; password: string }) => {
      const response = await api.post('/auth/register', data);
      return response.data;
    },
    onSuccess: () => {
      toast.success('Registration successful! Please login.');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.detail || 'Registration failed');
    },
  });
};
