import { Booking, AuthResponse, BookingPayload, AuthPayload } from './types';

// Xóa BASE_URL vì proxy sẽ xử lý
const BASE_URL = '';

const handleAuthError = () => {
    localStorage.removeItem('authToken');
    // Chuyển hướng người dùng về trang đăng nhập
    window.location.href = '/';
};

const getAuthToken = (): string => {
    const token = localStorage.getItem('authToken');
    if (!token) {
        throw new Error('Không tìm thấy token xác thực trong localStorage.');
    }
    return token;
};

// Hàm lấy danh sách đặt chỗ hoặc đặt chỗ cụ thể
export const getBookings = async (bookingId?: number): Promise<Booking[]> => {
    try {
        const url = bookingId ? `${BASE_URL}/booking/${bookingId}` : `${BASE_URL}/booking`;
        const token = getAuthToken();
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                Accept: 'application/json',
                Authorization: `Bearer ${token}`,
            },
        });

        if (response.status === 401 || response.status === 403) {
            handleAuthError();
            throw new Error('Xác thực thất bại. Vui lòng đăng nhập lại.');
        }

        if (!response.ok) {
            throw new Error(`Lỗi khi lấy thông tin đặt chỗ: ${response.statusText}`);
        }

        const data = await response.json();
        return Array.isArray(data) ? data : [data];
    } catch (error) {
        console.error('Lỗi khi lấy danh sách đặt chỗ:', error);
        throw error;
    }
};

// Hàm tạo đặt chỗ mới
export const createBooking = async (booking: BookingPayload): Promise<Booking> => {
    try {
        const response = await fetch(`${BASE_URL}/booking`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
            },
            body: JSON.stringify(booking),
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText || 'Lỗi khi tạo đặt chỗ');
        }
        return await response.json();
    } catch (error) {
        console.error('Lỗi khi tạo đặt chỗ:', error);
        throw error;
    }
};

// Hàm cập nhật đặt chỗ
export const updateBooking = async (
    bookingId: number,
    booking: Omit<Booking, 'bookingid'>
): Promise<void> => {
    try {
        const token = getAuthToken();
        console.log('Token được sử dụng:', token);
        const response = await fetch(`${BASE_URL}/booking/${bookingId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(booking),
        });

        if (response.status === 401 || response.status === 403) {
            handleAuthError();
            throw new Error('Xác thực thất bại. Vui lòng đăng nhập lại.');
        }

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText || 'Lỗi khi cập nhật đặt chỗ');
        }
    } catch (error) {
        console.error('Lỗi khi cập nhật đặt chỗ:', error);
        throw error;
    }
};

// Hàm xóa đặt chỗ
export const deleteBooking = async (bookingId: number): Promise<void> => {
    try {
        const token = getAuthToken();
        const response = await fetch(`${BASE_URL}/booking/${bookingId}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
                Authorization: `Bearer ${token}`,
            },
        });

        if (response.status === 401 || response.status === 403) {
            handleAuthError();
            throw new Error('Xác thực thất bại. Vui lòng đăng nhập lại.');
        }

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText || 'Lỗi khi xóa đặt chỗ');
        }
    } catch (error) {
        console.error('Lỗi khi xóa đặt chỗ:', error);
        throw error;
    }
};

// Hàm xác thực người dùng
export const authenticateUser = async (credentials: AuthPayload): Promise<AuthResponse> => {
    const url = `${BASE_URL}/auth`;
    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(credentials),
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText || 'Xác thực thất bại');
        }

        return await response.json();
    } catch (error) {
        console.error('Lỗi trong khi xác thực:', error);
        throw error;
    }
};
