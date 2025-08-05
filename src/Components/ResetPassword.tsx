/* eslint-disable jsx-a11y/label-has-associated-control */
/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from './Button';

const ResetPassword = () => {
  const [newPassword, setNewPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const navigate = useNavigate();

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');

    // TH1: Không nhập đủ các trường
    if (!newPassword || !confirmPassword) {
      setMessage('Trường bắt buộc nhập');
      return;
    }

    // TH2: Mật khẩu không khớp
    if (newPassword !== confirmPassword) {
      setMessage('Thông tin không hợp lệ. Mật khẩu nhập lại không khớp.');
      return;
    }

    // Giả lập logic kiểm tra mật khẩu hợp lệ (độ dài, ký tự đặc biệt...)
    if (newPassword.length < 6) {
      setMessage('Thông tin không hợp lệ. Mật khẩu phải có ít nhất 6 ký tự.');
      return;
    }

    // TH3: Cập nhật thành công
    setMessage('Thay đổi mật khẩu thành công');
    // Thực hiện gọi API để cập nhật mật khẩu

    // Quay về màn hình đăng nhập
    setTimeout(() => {
      navigate('/');
    }, 3000);
  };

  const handleCancel = () => {
    navigate('/');
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md border border-gray-300">
        <div className="bg-blue-500 text-white p-4 rounded-t-lg -mx-8 -mt-8 mb-6">
          <h1 className="text-xl font-bold">Cập nhật mật khẩu</h1>
        </div>
        <form onSubmit={handleUpdatePassword}>
          <div className="mb-4">
            <label className="block text-gray-700 mb-1">Mật khẩu mới *</label>
            <input
              type="password"
              value={newPassword}
              onChange={e => setNewPassword(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-1">
              Nhập lại mật khẩu mới *
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
            />
          </div>
          {message && (
            <p
              className={`mt-2 text-sm ${
                message.includes('thành công')
                  ? 'text-green-500'
                  : 'text-red-500'
              }`}
            >
              {message}
            </p>
          )}
          <div className="mt-8 flex justify-end gap-4">
            <Button
              type="submit"
              className="bg-blue-500 text-white hover:bg-blue-600"
            >
              Cập nhật
            </Button>
            <Button
              type="button"
              onClick={handleCancel}
              className="bg-gray-400 text-white hover:bg-gray-500"
            >
              Hủy
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
