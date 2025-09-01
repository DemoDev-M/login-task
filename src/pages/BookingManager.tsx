/* eslint-disable prettier/prettier */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createBooking, deleteBooking } from '../services/BookingService';
import { Booking } from '../services/types';

const BookingManager: React.FC = () => {
  const [booking, setBooking] = useState<Omit<Booking, 'bookingid'>>({
    firstname: '',
    lastname: '',
    totalprice: 0,
    depositpaid: false,
    bookingdates: {
      checkin: '',
      checkout: '',
    },
    additionalneeds: '',
  });

  const [bookingIdToDelete, setBookingIdToDelete] = useState<number | null>(
    null
  );
  const [message, setMessage] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    if (name === 'depositpaid') {
      setBooking(prev => ({
        ...prev,
        [name]: checked,
      }));
    } else if (name === 'checkin' || name === 'checkout') {
      setBooking(prev => ({
        ...prev,
        bookingdates: {
          ...prev.bookingdates,
          [name]: value,
        },
      }));
    } else {
      setBooking(prev => ({
        ...prev,
        [name]: type === 'number' ? Number(value) : value,
      }));
    }
  };

  const handleCreateBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');
    setError('');
    try {
      const newBooking = await createBooking(booking);
      setMessage(
        `Đã tạo đặt chỗ thành công! Booking ID: ${newBooking.bookingid}`
      );
      setBooking({
        firstname: '',
        lastname: '',
        totalprice: 0,
        depositpaid: false,
        bookingdates: { checkin: '', checkout: '' },
        additionalneeds: '',
      });
    } catch (err: unknown) {
      setError('Không thể tạo đặt chỗ. Vui lòng thử lại sau.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteBooking = async () => {
    if (!bookingIdToDelete) {
      setError('Vui lòng nhập ID đặt chỗ để xóa.');
      return;
    }
    setIsLoading(true);
    setMessage('');
    setError('');
    try {
      await deleteBooking(bookingIdToDelete);
      setMessage(`Đã xóa đặt chỗ với ID: ${bookingIdToDelete}`);
      setBookingIdToDelete(null);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Unexpected error');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4 font-sans">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-xl p-8 space-y-8">
        <h1 className="text-4xl font-bold text-center text-blue-800">
          Quản lý Đặt chỗ
        </h1>

        {message && (
          <div className="p-4 rounded-md bg-green-100 text-green-700 font-semibold">
            {message}
          </div>
        )}
        {error && (
          <div className="p-4 rounded-md bg-red-100 text-red-700 font-semibold">
            {error}
          </div>
        )}

        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-700">
            Tạo Đặt chỗ Mới
          </h2>
          <form
            onSubmit={handleCreateBooking}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <input
              className="px-4 py-2 border rounded-md w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="text"
              name="firstname"
              value={booking.firstname}
              onChange={handleChange}
              placeholder="Tên"
              required
            />
            <input
              className="px-4 py-2 border rounded-md w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="text"
              name="lastname"
              value={booking.lastname}
              onChange={handleChange}
              placeholder="Họ"
              required
            />
            <input
              className="px-4 py-2 border rounded-md w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="number"
              name="totalprice"
              value={booking.totalprice}
              onChange={handleChange}
              placeholder="Tổng giá"
              required
            />
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                name="depositpaid"
                checked={booking.depositpaid}
                onChange={handleChange}
                className="form-checkbox h-5 w-5 text-blue-600 rounded"
              />
              <span className="text-gray-700">Đã đặt cọc?</span>
            </label>
            <div className="col-span-1 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                className="px-4 py-2 border rounded-md w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                type="date"
                name="checkin"
                value={booking.bookingdates.checkin}
                onChange={handleChange}
                placeholder="Ngày nhận phòng"
                required
              />
              <input
                className="px-4 py-2 border rounded-md w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                type="date"
                name="checkout"
                value={booking.bookingdates.checkout}
                onChange={handleChange}
                placeholder="Ngày trả phòng"
                required
              />
            </div>
            <input
              className="col-span-1 md:col-span-2 px-4 py-2 border rounded-md w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              type="text"
              name="additionalneeds"
              value={booking.additionalneeds}
              onChange={handleChange}
              placeholder="Yêu cầu bổ sung"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="col-span-1 md:col-span-2 w-full bg-blue-600 text-white font-bold py-3 rounded-md hover:bg-blue-700 transition duration-300 ease-in-out disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Đang xử lý...' : 'Tạo Đặt chỗ'}
            </button>
          </form>
        </div>

        <div className="border-t pt-8 space-y-6">
          <h2 className="text-2xl font-semibold text-gray-700">
            Xóa Đặt chỗ
          </h2>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <input
              className="px-4 py-2 border rounded-md w-full focus:outline-none focus:ring-2 focus:ring-red-500"
              type="number"
              value={bookingIdToDelete || ''}
              onChange={e =>
                setBookingIdToDelete(Number(e.target.value))
              }
              placeholder="Nhập ID đặt chỗ"
              required
            />
            <button
              onClick={handleDeleteBooking}
              disabled={isLoading || !bookingIdToDelete}
              className="bg-red-600 text-white font-bold py-3 px-6 rounded-md hover:bg-red-700 transition duration-300 ease-in-out disabled:bg-gray-400 disabled:cursor-not-allowed w-full sm:w-auto"
            >
              {isLoading ? 'Đang xóa...' : 'Xóa Đặt chỗ'}
            </button>
          </div>
        </div>

        <div className="pt-8">
          <button
            onClick={() => navigate('/bookinglist')}
            className="w-full bg-gray-500 text-white font-bold py-3 rounded-md hover:bg-gray-600 transition duration-300 ease-in-out"
          >
            Trở về Danh sách Booking
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingManager;
