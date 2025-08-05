/* eslint-disable jsx-a11y/label-has-associated-control */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// eslint-disable-next-line no-unused-vars
import Input from './Input';
import Button from './Button';

const ForgotPassword = () => {
  const [username, setUsername] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleSendResetLink = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setIsLoading(true);

    if (!username) {
      setMessage('Tên đăng nhập là trường bắt buộc.');
      setIsLoading(false);
      return;
    }

    // Giả lập logic xử lý
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      // Giả lập kiểm tra tên đăng nhập
      if (username === 'admin') {
        setMessage('Một mã xác thực đã được gửi đến SĐT của bạn.');
        // Chuyển hướng đến trang đặt lại mật khẩu sau 3 giây
        setTimeout(() => {
          navigate('/reset-password');
        }, 3000);
      } else {
        setMessage('Tên đăng nhập không tồn tại.');
      }
    } catch (error) {
      setMessage('Đã xảy ra lỗi. Vui lòng thử lại.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/');
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100 p-4 font-sans">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md border border-gray-300">
        <div className="bg-blue-300 text-gray-900 p-4 rounded-t-lg">
          <h1 className="text-xl font-bold">Lấy lại mật khẩu</h1>
        </div>
        <form onSubmit={handleSendResetLink} className="p-8">
          <div className="flex flex-col mb-6">
            <label className="text-gray-700 font-medium mb-2">
              Tên đăng nhập <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
            />
          </div>
          {message && (
            <p
              className={`text-sm ${
                message.includes('thành công') ||
                message.includes('đã được gửi')
                  ? 'text-green-500'
                  : 'text-red-500'
              } mt-2 mb-4`}
            >
              {message}
            </p>
          )}
          <div className="flex justify-center gap-4 mt-8">
            <Button
              type="submit"
              className="bg-blue-500 text-white hover:bg-blue-600 font-semibold py-2 px-6 rounded-lg transition-colors"
              disabled={isLoading}
            >
              {isLoading ? 'Đang gửi...' : 'Gửi'}
            </Button>
            <Button
              type="button"
              onClick={handleCancel}
              className="bg-gray-400 text-white hover:bg-gray-500 font-semibold py-2 px-6 rounded-lg transition-colors"
            >
              Hủy
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
