import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getBookings, deleteBooking } from '../services/BookingService';
import { Booking } from '../services/types';
import Button from '../Components/Button';

const BookingList: React.FC = () => {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>('');
    const [searchId, setSearchId] = useState<string>('');
    const [message, setMessage] = useState<string>('');
    const [showConfirm, setShowConfirm] = useState<boolean>(false);
    const [bookingToDelete, setBookingToDelete] = useState<number | null>(null);
    const navigate = useNavigate();

    const fetchBookings = async (id?: number) => {
        setIsLoading(true);
        try {
            const fetchedBookings = await getBookings(id);
            setBookings(fetchedBookings);
            setError('');
        } catch (err) {
            console.error('Lỗi khi lấy dữ liệu booking:', err);
            setError('Không thể tải danh sách booking. Vui lòng thử lại.');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    const handleSearch = () => {
        if (searchId) {
            const id = parseInt(searchId, 10);
            if (!isNaN(id)) {
                fetchBookings(id);
            } else {
                setError('ID tìm kiếm không hợp lệ.');
            }
        } else {
            fetchBookings();
        }
    };

    const handleDelete = (bookingId: number) => {
        setBookingToDelete(bookingId);
        setShowConfirm(true);
    };

    const confirmDelete = async () => {
        if (bookingToDelete !== null) {
            try {
                await deleteBooking(bookingToDelete);
                setMessage('Xóa booking thành công!');
                // Cập nhật lại danh sách sau khi xóa
                fetchBookings();
            } catch (err) {
                console.error('Lỗi khi xóa booking:', err);
                setError('Không thể xóa booking. Vui lòng thử lại.');
            } finally {
                setShowConfirm(false);
                setBookingToDelete(null);
                setTimeout(() => setMessage(''), 3000);
            }
        }
    };

    const cancelDelete = () => {
        setShowConfirm(false);
        setBookingToDelete(null);
    };

    const handleLogout = () => {
        localStorage.removeItem('authToken');
        navigate('/');
    };

    if (isLoading) {
        return (
            <div className="text-center mt-8">
                Đang tải danh sách booking...
            </div>
        );
    }

    if (error) {
        return <div className="text-center mt-8 text-red-500">{error}</div>;
    }

    return (
        <div className="container mx-auto p-4">
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-2xl font-bold">Danh sách Booking</h1>
                <Button
                    className="bg-red-600 text-white"
                    onClick={handleLogout}
                >
                    Đăng xuất
                </Button>
            </div>
            {message && (
                <div
                    className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-4"
                    role="alert"
                >
                    <span className="block sm:inline">{message}</span>
                </div>
            )}
            <div className="flex flex-col sm:flex-row justify-between items-center mb-4 space-y-2 sm:space-y-0 sm:space-x-2">
                <div className="flex w-full sm:w-auto space-x-2">
                    <input
                        type="text"
                        placeholder="Tìm kiếm theo ID"
                        value={searchId}
                        onChange={e => setSearchId(e.target.value)}
                        className="w-full sm:w-auto px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <Button
                        className="bg-blue-500 text-white"
                        onClick={handleSearch}
                    >
                        Tìm kiếm
                    </Button>
                </div>
                <Button
                    className="w-full sm:w-auto bg-green-500 text-white"
                    onClick={() => navigate('/bookingmanager')}
                >
                    Đặt phòng mới
                </Button>
            </div>
            {bookings.length > 0 ? (
                <ul className="space-y-4">
                    {bookings.map(booking => (
                        <li
                            key={booking.bookingid}
                            className="p-4 border rounded-md shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center"
                        >
                            <div className="mb-2 sm:mb-0">
                                <p>
                                    <strong>ID Booking:</strong>{' '}
                                    {booking.bookingid}
                                </p>
                                {booking.bookingdates && (
                                    <>
                                        <p>
                                            <strong>Check-in:</strong>{' '}
                                            {booking.bookingdates.checkin}
                                        </p>
                                        <p>
                                            <strong>Check-out:</strong>{' '}
                                            {booking.bookingdates.checkout}
                                        </p>
                                    </>
                                )}
                                <p>
                                    <strong>Giá:</strong> {booking.totalprice}
                                </p>
                                <p>
                                    <strong>Tên:</strong> {booking.firstname}{' '}
                                    {booking.lastname}
                                </p>
                            </div>
                            <div className="flex space-x-2 mt-2 sm:mt-0">
                                <Button
                                    className="bg-yellow-500 text-white"
                                    onClick={() =>
                                        navigate(
                                            `/updatebooking/${booking.bookingid}`
                                        )
                                    }
                                >
                                    Sửa
                                </Button>
                                <Button
                                    className="bg-red-500 text-white"
                                    onClick={() =>
                                        handleDelete(booking.bookingid)
                                    }
                                >
                                    Xóa
                                </Button>
                            </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <div className="text-center text-gray-500 mt-8">
                    Không có booking nào được tìm thấy.
                </div>
            )}

            {showConfirm && (
                <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex justify-center items-center">
                    <div className="bg-white p-6 rounded-lg shadow-xl max-w-sm mx-auto">
                        <h3 className="text-lg font-semibold mb-4">
                            Xác nhận xóa
                        </h3>
                        <p className="mb-4">
                            Bạn có chắc chắn muốn xóa booking này không?
                        </p>
                        <div className="flex justify-end space-x-2">
                            <Button
                                className="bg-gray-300 text-black"
                                onClick={cancelDelete}
                            >
                                Hủy
                            </Button>
                            <Button
                                className="bg-red-500 text-white"
                                onClick={confirmDelete}
                            >
                                Xóa
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BookingList;
