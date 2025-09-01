import { AuthResponse, AuthPayload } from './types';

// Hàm lấy token từ Local Storage
export const getAuthToken = (): string | null => {
    return localStorage.getItem('authToken');
};

// Hàm xác thực người dùng
export const authenticateUser = async (credentials: AuthPayload): Promise<AuthResponse> => {
    // Sửa đường dẫn API thành '/auth' để khớp với cấu hình proxy
    const url = '/auth';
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
            throw new Error(errorText || 'Authentication failed');
        }

        const data: AuthResponse = await response.json();
        return data;
    } catch (error) {
        console.error('Lỗi trong khi xác thực:', error);
        throw error;
    }
};
