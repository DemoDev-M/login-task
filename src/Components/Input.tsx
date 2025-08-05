/* eslint-disable prettier/prettier */
/* eslint-disable react/display-name */
import React from 'react';

const Input = React.forwardRef<
  HTMLInputElement,
  {
    label: string;
    type: string;
    value: string;
    // eslint-disable-next-line no-unused-vars
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    autoComplete?: string;
    // eslint-disable-next-line prettier/prettier
      }
      >((props, ref) => {
        return (
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              {props.label}
            </label>
            <input
              type={props.type}
              value={props.value}
              onChange={props.onChange}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              ref={ref}
              autoComplete={props.autoComplete}
            />
          </div>
        );
      });

export default Input;
