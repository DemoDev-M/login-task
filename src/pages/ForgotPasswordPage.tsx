import React from 'react';
import { useNavigate } from 'react-router-dom';

const ForgotPasswordPage: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="p-8 text-center">
      <h1 className="text-2xl font-bold mb-4">Trang Quên mật khẩu</h1>
      <p>Vui lòng liên hệ quản trị viên để đặt lại mật khẩu.</p>
      <button
        onClick={() => navigate('/')}
        className="mt-4 py-2 px-4 bg-gray-200 rounded hover:bg-gray-300 transition-colors"
      >
        Quay lại Đăng nhập
      </button>
    </div>
  );
};

export default ForgotPasswordPage;
