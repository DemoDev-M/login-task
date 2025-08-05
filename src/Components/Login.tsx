/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from './Input';
import Button from './Button';

// Giả định kiểu dữ liệu cho phản hồi từ API
// eslint-disable-next-line no-unused-vars
interface AuthResponse {
  success: boolean;
  message?: string;
  requiresOtp?: boolean;
  isLoggedInSameDevice?: boolean;
  lastLoginTime?: string;
}

const Login: React.FC = () => {
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  const usernameRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (usernameRef.current) {
        usernameRef.current.value = '';
      }
      if (passwordRef.current) {
        passwordRef.current.value = '';
      }
      setUsername('');
      setPassword('');
      setError('');
      setMessage('');
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setIsLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));

      const mockResponse = {
        success: username === 'admin' && password === '123456',
        message:
          username === 'admin' && password === '123456'
            ? 'Đăng nhập thành công'
            : 'Sai tên đăng nhập hoặc mật khẩu.',
        requiresOtp: username === 'admin' && password === '123456',
        isLoggedInSameDevice: true,
        lastLoginTime: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
      };

      if (!mockResponse.success) {
        setError(mockResponse.message || 'Lỗi không xác định.');
        setIsLoading(false);
        return;
      }

      if (mockResponse.requiresOtp) {
        const now = new Date();
        const lastLogin = new Date(mockResponse.lastLoginTime || 0);
        const timeDiffInHours =
          (now.getTime() - lastLogin.getTime()) / (1000 * 60 * 60);

        const isLoginSameDevice = mockResponse.isLoggedInSameDevice;
        const isWithin3Hours = timeDiffInHours <= 3;
        const isLoginSameBrowser = true;

        if (isWithin3Hours && isLoginSameDevice && isLoginSameBrowser) {
          setMessage('Đăng nhập thành công');
          navigate('/home');
        } else {
          setMessage('Tài khoản cần xác thực OTP. Một mã OTP đã được gửi.');
          localStorage.setItem('otpResendAttempts', '0');
          localStorage.setItem('otpVerifyAttempts', '0');
          navigate('/otp-verification');
        }
      } else {
        setMessage('Đăng nhập thành công');
        navigate('/home');
      }
    } catch (err: any) {
      setError(
        err.message || 'Không thể kết nối đến server. Vui lòng thử lại.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate('/forgot-password');
  };

  return (
    <div className="flex h-screen bg-white font-sans">
      {/* Phần nền màu xanh chéo bên trái */}
      <div className="w-1/3 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full transform -skew-x-12 origin-top-left bg-blue-900 -ml-16"></div>
      </div>

      {/* Phần form đăng nhập bên phải */}
      <div className="w-2/3 flex items-center justify-center p-8">
        <div className="z-10 w-full max-w-sm">
          <form onSubmit={handleLogin} autoComplete="off">
            <div className="mb-4">
              <Input
                label="TÊN ĐĂNG NHẬP"
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                ref={usernameRef}
                autoComplete="new-username"
              />
            </div>
            <div className="mb-6">
              <Input
                label="MẬT KHẨU"
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                ref={passwordRef}
                autoComplete="new-password"
              />
            </div>
            {error && <div className="text-red-500 text-sm">{error}</div>}
            {message && <div className="text-green-500 text-sm">{message}</div>}
            <div className="mt-4 flex items-center justify-between">
              <Button
                type="submit"
                className="bg-blue-800 text-white hover:bg-blue-900 px-4 py-2 rounded-md font-semibold text-sm"
                disabled={isLoading}
              >
                {isLoading ? 'Đang đăng nhập...' : 'Đăng nhập'}
              </Button>
              <a
                href="#"
                onClick={handleForgotPassword}
                className="text-blue-800 hover:underline text-sm"
              >
                Quên mật khẩu
              </a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
