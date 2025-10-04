import React, { useEffect, useState } from 'react';
import './Toast.css';

export interface ToastProps {
  type?: 'success' | 'error';
  title?: string;
  message: string;
  duration?: number;
  closable?: boolean;
  position?: 'bottom-right';
  onClose?: () => void;
  className?: string;
}

export const Toast: React.FC<ToastProps> = ({
  type = 'success',
  title,
  message,
  duration = 5000,
  closable = true,
  position = 'bottom-right',
  onClose,
  className = ''
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const showTimer = setTimeout(() => {
      setIsVisible(true);
    }, 10);

    let hideTimer: number;
    if (duration > 0) {
      hideTimer = setTimeout(() => {
        handleClose();
      }, duration);
    }

    return () => {
      clearTimeout(showTimer);
      if (hideTimer) clearTimeout(hideTimer);
    };
  }, [duration]);

  const handleClose = () => {
    setIsExiting(true);
    setTimeout(() => {
      onClose?.();
    }, 300);
  };

  const getIcon = () => {
    switch (type) {
      case 'success':
        return (
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" width="20" height="20">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
        );
      case 'error':
      default:
        return (
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" width="20" height="20">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
          </svg>
        );
    }
  };

  const toastClasses = [
    'toast',
    `toast--${type}`,
    `toast--${position}`,
    isVisible && !isExiting && 'toast--visible',
    isExiting && 'toast--exiting',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={toastClasses}>
      <div className="toast__content">
        <div className="toast__icon">
          {getIcon()}
        </div>
        
        <div className="toast__body">
          {title && (
            <div className="toast__title">
              {title}
            </div>
          )}
          <div className="toast__message">
            {message}
          </div>
        </div>
        
        {closable && (
          <button
            className="toast__close"
            onClick={handleClose}
            aria-label="Close message"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" width="16" height="16">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
      
      {duration > 0 && (
        <div className="toast__progress">
          <div 
            className="toast__progress-bar"
            style={{
              animationDuration: `${duration}ms`
            }}
          />
        </div>
      )}
    </div>
  );
};
