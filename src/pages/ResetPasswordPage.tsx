import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { authApi } from '../services/api/auth.api';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import toast from 'react-hot-toast';

interface ResetPasswordInput {
  otp: string;
  newPassword: string;
}

export const ResetPasswordPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || '';
  const [isLoading, setIsLoading] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<ResetPasswordInput>();

  const onSubmit = async (data: ResetPasswordInput) => {
    setIsLoading(true);
    try {
      if (!isVerified) {
        await authApi.verifyResetOTP(email, data.otp);
        setIsVerified(true);
        toast.success('OTP verified! Enter new password.');
      } else {
        await authApi.resetPassword({ email, otp: data.otp, newPassword: data.newPassword });
        toast.success('Password reset successfully');
        navigate('/login');
      }
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } }; message?: string };
      toast.error(err.response?.data?.message || 'Failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
      <div className="max-w-md w-full space-y-8 bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900 dark:text-gray-100">
            Reset Password
          </h2>
           <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">
            for <span className="font-medium text-indigo-600 dark:text-indigo-400">{email}</span>
          </p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <Input
                label="Verification Code"
                {...register('otp', { required: 'OTP is required' })}
                error={errors.otp?.message}
                placeholder="Enter OTP"
                disabled={isVerified}
              />
            </div>
            {isVerified && (
              <div className="mt-4">
                <Input
                  label="New Password"
                  type="password"
                  {...register('newPassword', { required: 'New password is required', minLength: { value: 6, message: 'Min 6 chars' } })}
                  error={errors.newPassword?.message}
                  placeholder="Enter new password"
                />
              </div>
            )}
          </div>

          <div>
            <Button
              type="submit"
              variant="primary"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? 'Processing...' : (isVerified ? 'Reset Password' : 'Verify OTP')}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
