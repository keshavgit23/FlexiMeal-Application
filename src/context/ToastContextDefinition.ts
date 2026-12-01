import { createContext } from 'react';
import type { ToastType } from '../types/ui-elements/toast';

export interface ToastContextType {
  showToast: (message: string, type?: ToastType, duration?: number) => void;
  hideToast: () => void;
}

export const ToastContext = createContext<ToastContextType | undefined>(
  undefined
);