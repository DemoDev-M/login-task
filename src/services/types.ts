export interface AuthResponse {
    token: string;
}

export interface AuthPayload {
    username: string;
    password: string;
}

export interface Booking {
    bookingid: number;
    firstname: string;
    lastname: string;
    totalprice: number;
    depositpaid: boolean;
    bookingdates: {
        checkin: string;
        checkout: string;
    };
    additionalneeds: string;
}

// Kiểu dữ liệu cho việc tạo đặt chỗ mới
export interface BookingPayload {
    firstname: string;
    lastname: string;
    totalprice: number;
    depositpaid: boolean;
    bookingdates: {
        checkin: string;
        checkout: string;
    };
    additionalneeds: string;
}

// Kiểu dữ liệu cho việc xác thực OTP
export interface OtpPayload {
    otp: string;
    // Thêm các trường khác nếu cần, ví dụ: 'userIdentifier'
}

// Kiểu dữ liệu cho việc yêu cầu đặt lại mật khẩu
export interface ForgotPasswordPayload {
    email: string;
}

// Kiểu dữ liệu cho việc đặt lại mật khẩu
export interface ResetPasswordPayload {
    password: string;
    confirmPassword: string;
    resetToken: string;
}
