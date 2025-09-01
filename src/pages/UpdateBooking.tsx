import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getBookings, updateBooking } from '../services/BookingService.ts';
import { Booking } from '../services/types.ts';

const UpdateBooking: React.FC = () => {
    const { bookingId } = useParams<{ bookingId: string }>();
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
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [message, setMessage] = useState<string | null>(null);

    useEffect(() => {
        const fetchBookingDetails = async () => {
            if (!bookingId) {
                setError('Không tìm thấy ID booking.');
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                // `getBookings` có thể trả về mảng, nên ta lấy phần tử đầu tiên
                const data = await getBookings(parseInt(bookingId));
                if (data && data.length > 0) {
                    setBooking(data[0]);
                } else {
                    throw new Error('Không tìm thấy đặt chỗ.');
                }
            } catch (err: unknown) {
                setError((err as Error).message);
            } finally {
                setLoading(false);
            }
        };

        fetchBookingDetails();
    }, [bookingId]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        if (name === 'depositpaid') {
            setBooking(prev => ({ ...prev, [name]: checked }));
        } else if (name === 'checkin' || name === 'checkout') {
            setBooking(prev => ({
                ...prev,
                bookingdates: { ...prev.bookingdates, [name]: value },
            }));
        } else {
            setBooking(prev => ({
                ...prev,
                [name]: type === 'number' ? Number(value) : value,
            }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (!bookingId) {
                setError('ID booking không hợp lệ.');
                setLoading(false);
                return;
            }
            await updateBooking(parseInt(bookingId), booking);
            setMessage('Cập nhật đặt chỗ thành công!');
        } catch (err: unknown) {
            setError((err as Error).message);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="text-center text-gray-600">
                Đang tải thông tin...
            </div>
        );
    }

    if (error) {
        return <div className="text-center text-red-500">Lỗi: {error}</div>;
    }

    return (
        <div className="bg-white p-6 rounded-lg shadow-md max-w-xl mx-auto mt-10">
            <h2 className="text-2xl font-bold mb-4">
                Cập nhật Đặt chỗ ID: {bookingId}
            </h2>
            {message && <div className="text-green-500 mb-4">{message}</div>}
            {error && <div className="text-red-500 mb-4">{error}</div>}
            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    type="text"
                    name="firstname"
                    value={booking.firstname}
                    onChange={handleChange}
                    placeholder="Tên"
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                    type="text"
                    name="lastname"
                    value={booking.lastname}
                    onChange={handleChange}
                    placeholder="Họ"
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                    type="number"
                    name="totalprice"
                    value={booking.totalprice}
                    onChange={handleChange}
                    placeholder="Giá"
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <label className="flex items-center space-x-2">
                    <input
                        type="checkbox"
                        name="depositpaid"
                        checked={booking.depositpaid}
                        onChange={handleChange}
                    />
                    <span>Đã thanh toán cọc</span>
                </label>
                <input
                    type="date"
                    name="checkin"
                    value={booking.bookingdates.checkin}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                    type="date"
                    name="checkout"
                    value={booking.bookingdates.checkout}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                    type="text"
                    name="additionalneeds"
                    value={booking.additionalneeds}
                    onChange={handleChange}
                    placeholder="Nhu cầu bổ sung"
                    className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white font-bold py-3 rounded-md hover:bg-blue-700 transition duration-300 ease-in-out disabled:bg-gray-400"
                >
                    {loading ? 'Đang cập nhật...' : 'Cập nhật Đặt chỗ'}
                </button>
            </form>
        </div>
    );
};

export default UpdateBooking;
