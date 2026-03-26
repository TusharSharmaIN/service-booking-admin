import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import type { AxiosError } from 'axios';
import { loginApi } from '@/api/auth.api';
import { useAuthStore } from '@/store/auth.store';

export const useLogin = () => {
  const setAuth = useAuthStore((state) => state.setAuth);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: loginApi,
    onSuccess: (data) => {
      setAuth(data.token, data.user);
      toast.success('Login successful!');
      navigate('/services');
    },
    onError: (error: AxiosError<{ message: string }> | Error) => {
      const message = 
        (error as AxiosError<{ message: string }>)?.response?.data?.message || 
        (error as Error).message || 
        'Invalid email or password';
      toast.error(message);
    },
  });
};
