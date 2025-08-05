import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const OtpVerification = () => {
  const [otp, setOtp] = useState<string[]>(new Array(6).fill(''));
  const [timer, setTimer] = useState(60);
  const [isResending, setIsResending] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const inputRefs = useRef<HTMLInputElement[]>([]);

  useEffect(() => {
    // Khởi tạo timer khi component mount
    const countdown = setInterval(() => {
      setTimer(prevTimer => {
        if (prevTimer === 1) {
          clearInterval(countdown);
          return 0;
        }
        return prevTimer - 1;
      });
    }, 1000);

    return () => clearInterval(countdown);
  }, [isResending]); // Kích hoạt lại timer khi gửi lại mã OTP

  const handleChange = (element: HTMLInputElement, index: number) => {
    const value = element.value;
    if (/[^0-9]/.test(value)) {
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Chuyển focus sang ô tiếp theo
    if (value !== '' && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleResendOtp = () => {
    setIsResending(true);
    setTimer(60);
    setOtp(new Array(6).fill(''));
    setError('');
    setMessage('Một mã OTP mới đã được gửi.');
    setTimeout(() => {
      setIsResending(false);
    }, 1000); // Giả lập thời gian gửi mã
  };

  const handleVerifyOtp = () => {
    setError('');
    setMessage('');
    const otpCode = otp.join('');
    if (otpCode.length !== 6) {
      setError('Vui lòng nhập đủ 6 chữ số của mã OTP.');
      return;
    }

    // Giả lập logic xác thực OTP
    if (otpCode === '123456') {
      // OTP mẫu
      setMessage('Xác thực OTP thành công!');
      setTimeout(() => navigate('/home'), 1500);
    } else {
      setError('Mã OTP không chính xác. Vui lòng thử lại.');
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100 p-4">
      <div className="bg-white p-8 rounded-lg shadow-xl text-center max-w-md w-full">
        <h2 className="text-3xl font-bold mb-4 text-gray-800">
          Xác thực mã OTP
        </h2>
        <p className="text-gray-600 mb-6">
          Mã xác thực đã được gửi đến SĐT 097****180
        </p>
        <div className="flex justify-center gap-2 mb-6">
          {otp.map((value, index) => (
            <input
              key={index}
              type="text"
              maxLength={1}
              className="w-10 h-12 text-center text-xl font-bold border-2 border-gray-300 rounded-md focus:border-blue-500 focus:outline-none transition-all duration-200"
              value={value}
              onChange={e => handleChange(e.target, index)}
              onFocus={e => e.target.select()}
              // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
              ref={el => (inputRefs.current[index] = el!)}
            />
          ))}
        </div>
        <div className="text-sm text-gray-500 mb-6">
          Mã OTP sẽ hết hạn trong{' '}
          <span className="text-red-500 font-bold">{timer}s</span>
        </div>
        <button
          onClick={handleResendOtp}
          disabled={timer > 0 || isResending}
          className={`text-blue-600 hover:underline font-medium mb-8 transition-opacity duration-200 ${
            timer > 0 || isResending ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          Gửi lại mã OTP
        </button>
        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        {message && <p className="text-green-500 text-sm mt-2">{message}</p>}
        <div className="mt-6">
          <button
            onClick={handleVerifyOtp}
            className="w-full bg-blue-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors duration-200 shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
          >
            Xác nhận
          </button>
        </div>
      </div>
    </div>
  );
};

export default OtpVerification;
