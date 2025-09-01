/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable prettier/prettier */
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../Components/Input';
import Button from '../Components/Button';
import { authenticateUser } from '../services/AuthService';

const Login: React.FC = () => {
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [validationErrors, setValidationErrors] = useState<{
    username?: string;
    password?: string;
  }>({});
  const navigate = useNavigate();
  const usernameRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setUsername('');
    setPassword('');
    setError('');
    setMessage('');
    setValidationErrors({});
  }, []);

  const validateForm = () => {
    const errors: { username?: string; password?: string } = {};
    if (!username.trim()) {
      errors.username = 'Tên đăng nhập không được để trống.';
    }
    if (!password.trim()) {
      errors.password = 'Mật khẩu không được để trống.';
    }
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setIsLoading(true);

    if (!validateForm()) {
      setIsLoading(false);
      return;
    }

    try {
      const credentials = { username, password };
      const data = await authenticateUser(credentials);

      console.log('Đăng nhập thành công, token:', data.token);
      localStorage.setItem('authToken', data.token);
      setMessage('Đăng nhập thành công!');
      // Chuyển hướng trực tiếp đến trang danh sách booking
      navigate('/bookinglist');
    } catch (err: unknown) {
      console.error('Lỗi khi kết nối đến API:', err);
      if (err instanceof Error) {
        setError(err.message || 'Lỗi không xác định.');
      } else {
        setError('Tên đăng nhập hoặc mật khẩu không đúng.');
      }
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
          <form onSubmit={handleLogin}>
            <h1 className="text-3xl font-bold text-center mb-6">
              Đăng nhập
            </h1>
            <Input
              label="Tên đăng nhập"
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              ref={usernameRef}
              autoComplete="username"
              error={validationErrors.username}
            />
            <Input
              label="Mật khẩu"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              ref={passwordRef}
              autoComplete="current-password"
              error={validationErrors.password}
            />
            {error && (
              <p className="text-red-500 text-sm mt-2">{error}</p>
            )}
            {message && (
              <p className="text-green-500 text-sm mt-2">
                {message}
              </p>
            )}
            <div className="flex justify-between items-center mt-6">
              <a
                href="#"
                onClick={handleForgotPassword}
                className="text-sm text-blue-600 hover:underline"
              >
                Quên mật khẩu?
              </a>
              <Button
                type="submit"
                className="bg-blue-600 text-white hover:bg-blue-700"
                disabled={isLoading}
              >
                {isLoading ? 'Đang tải...' : 'Đăng nhập'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
