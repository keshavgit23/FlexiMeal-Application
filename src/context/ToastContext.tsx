import React, { useState } from 'react';
import Toast from '../components/ui-elements/Toast';
import { ToastContext } from './ToastContextDefinition';

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [toast, setToast] = useState<{
    message: string;
    type: import('../types/ui-elements/toast').ToastType;
    duration: number;
  } | null>(null);

  const showToast = (
    message: string,
    type: import('../types/ui-elements/toast').ToastType = 'info',
    duration = 3000
  ) => {
    setToast({ message, type, duration });
  };

  const hideToast = () => {
    setToast(null);
  };

  return (
    <ToastContext.Provider value={{ showToast, hideToast }}>
      {children}

      {toast && (
        <div className="fixed right-4 top-4 z-[9999]">
          <Toast
            type={toast.type}
            message={toast.message}
            duration={toast.duration}
            onClose={hideToast}
          />
        </div>
      )}
    </ToastContext.Provider>
  );
};