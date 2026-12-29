export type ToastType = 'error' | 'success' | 'info';

export interface ToastMessage {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
}

type ToastListener = (toasts: ToastMessage[]) => void;

class ToastManager {
  private toasts: ToastMessage[] = [];
  private listeners: Set<ToastListener> = new Set();

  subscribe(listener: ToastListener) {
    this.listeners.add(listener);
    listener(this.toasts);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    this.listeners.forEach(listener => listener([...this.toasts]));
  }

  show(message: string, type: ToastType = 'info', duration = 4500) {
    const id = Math.random().toString(36).substring(2, 9);
    const toastItem: ToastMessage = { id, type, message, duration };
    
    // Avoid duplicate identical messages
    if (this.toasts.some(t => t.message === message)) {
      return id;
    }

    this.toasts = [...this.toasts, toastItem];
    this.notify();

    if (duration > 0) {
      setTimeout(() => {
        this.dismiss(id);
      }, duration);
    }

    return id;
  }

  error(message: string, duration = 5000) {
    return this.show(message, 'error', duration);
  }

  success(message: string, duration = 4000) {
    return this.show(message, 'success', duration);
  }

  info(message: string, duration = 4000) {
    return this.show(message, 'info', duration);
  }

  dismiss(id: string) {
    this.toasts = this.toasts.filter(t => t.id !== id);
    this.notify();
  }
}

export const toast = new ToastManager();
