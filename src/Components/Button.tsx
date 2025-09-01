import React from 'react';

interface ButtonProps {
    type?: 'button' | 'submit' | 'reset';
    className?: string;
    disabled?: boolean;
    onClick?: () => void;
    children: React.ReactNode;
}

const Button = ({ type, className, disabled, onClick, children }: ButtonProps) => {
    return (
        <button
            type={type}
            className={`px-4 py-2 rounded-md font-semibold ${className} ${
                disabled ? 'opacity-50 cursor-not-allowed' : ''
            }`}
            disabled={disabled}
            onClick={onClick}
        >
            {children}
        </button>
    );
};

export default Button;
