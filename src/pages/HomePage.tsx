import React from 'react';
import { useNavigate } from 'react-router-dom';

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Thực hiện logic đăng xuất, ví dụ xóa token, xóa localStorage
    // Sau đó điều hướng về trang đăng nhập
    navigate('/');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-8">
      <div className="bg-white p-10 rounded-lg shadow-lg text-center">
        <h1 className="text-3xl font-bold mb-4 text-gray-800">
          Chào mừng bạn đã đăng nhập thành công!
        </h1>
        <p className="text-gray-600 mb-6">Đây là trang chủ.</p>
        <button
          onClick={handleLogout}
          className="px-6 py-2 rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 transition-colors duration-200"
        >
          Quay lại trang Đăng nhập
        </button>
      </div>
    </div>
  );
};

export default HomePage;
