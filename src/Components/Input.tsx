import React from 'react';

interface InputProps {
    label: string;
    type: string;
    value: string;
    error?: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    autoComplete?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ label, type, value, error, onChange, autoComplete }, ref) => {
        return (
            <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-1">{label}</label>
                <input
                    ref={ref}
                    type={type}
                    value={value}
                    onChange={onChange}
                    autoComplete={autoComplete}
                    className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                        error ? 'border-red-500 focus:ring-red-500' : 'focus:ring-blue-500'
                    }`}
                />
                {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
            </div>
        );
    }
);

export default Input;
