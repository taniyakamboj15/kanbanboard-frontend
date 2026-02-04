import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { authApi } from '../services/api/auth.api';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import toast from 'react-hot-toast';

interface VerifyEmailInput {
  otp: string;
}

export const EmailVerificationPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || '';
  const [isLoading, setIsLoading] = useState(false);

  // If no email in state, redirect to register
  if (!email) {
    // Ideally we might want to redirect, but let's allow manual email entry if needed or just redirect
    // navigate('/register');
  }

  const { register, handleSubmit, formState: { errors } } = useForm<VerifyEmailInput>();

  const onSubmit = async (data: VerifyEmailInput) => {
    setIsLoading(true);
    try {
      await authApi.verifyEmail(email, data.otp);
      toast.success('Email verified successfully! Please login.');
      navigate('/login');
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } }; message?: string };
      toast.error(err.response?.data?.message || 'Verification failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
      <div className="max-w-md w-full space-y-8 bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 dark:text-gray-100">
            Verify your email
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">
            We sent a code to <span className="font-medium text-indigo-600 dark:text-indigo-400">{email}</span>
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
               <Input
                label="Verification Code"
                {...register('otp', { required: 'OTP is required' })}
                error={errors.otp?.message}
                placeholder="Enter 6-digit code"
              />
            </div>
          </div>

          <div>
            <Button
              type="submit"
              variant="primary"
              className="w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              disabled={isLoading}
            >
              {isLoading ? 'Verifying...' : 'Verify Email'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
