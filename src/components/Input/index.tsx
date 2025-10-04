import { useState, forwardRef } from 'react';
import './Input.css';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  clearable?: boolean;
  showPasswordToggle?: boolean;
  error?: boolean;
  errorMessage?: string;
  hint?: string;
  label?: string;
  inputSize?: 'small' | 'medium' | 'large';
  variant?: 'default' | 'outlined' | 'filled';
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      type = 'text',
      clearable = false,
      showPasswordToggle = false,
      error = false,
      errorMessage,
      hint,
      label,
      inputSize = 'medium',
      variant = 'default',
      className = '',
      value,
      onChange,
      ...props
    },
    ref
  ) => {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [inputValue, setInputValue] = useState(value || '');

    const isPassword = type === 'password';
    const shouldShowPasswordToggle = isPassword && showPasswordToggle;
    const currentType = isPassword ? (isPasswordVisible ? 'text' : 'password') : type;

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setInputValue(e.target.value);
      onChange?.(e);
    };

    const handleClear = () => {
      setInputValue('');
      const syntheticEvent = {
        target: { value: '' },
        currentTarget: { value: '' }
      } as React.ChangeEvent<HTMLInputElement>;
      onChange?.(syntheticEvent);
    };

    const togglePasswordVisibility = () => {
      setIsPasswordVisible(!isPasswordVisible);
    };

    const inputClasses = [
      'input',
      `input--${inputSize}`,
      `input--${variant}`,
      error && 'input--error',
      className
    ].filter(Boolean).join(' ');

    return (
      <div className="input-wrapper">
        {label && (
          <label className="input-label" htmlFor={props.id}>
            {label}
          </label>
        )}
        
        <div className="input-container">
          <input
            ref={ref}
            type={currentType}
            value={inputValue}
            onChange={handleInputChange}
            className={inputClasses}
            autoComplete="off"
            {...props}
          />
          
          <div className="input-actions">
            {clearable && inputValue && (
              <button
                type="button"
                className="input-action input-action--clear"
                onClick={handleClear}
                aria-label="Clear field"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" width="16" height="16">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            )}
            
            {shouldShowPasswordToggle && (
              <button
                type="button"
                className="input-action input-action--password"
                onClick={togglePasswordVisibility}
                aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
              >
                {isPasswordVisible ? (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" width="16" height="16">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" width="16" height="16">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  </svg>
                )}
              </button>
            )}
          </div>
        </div>
        
        {error && errorMessage && (
          <div className="input-error-message">
            {errorMessage}
          </div>
        )}
        
        {error && !errorMessage && (
          <div className="input-error-message">
            This field has an error
          </div>
        )}
        
        {!error && hint && (
          <div className="input-hint">
            {hint}
          </div>
        )}
      </div>
    );
  }
);
