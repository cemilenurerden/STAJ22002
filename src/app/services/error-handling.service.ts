import { Injectable } from '@angular/core';
import { LoggingService } from './logging.service';
import { ERROR_MESSAGES } from '../constants/notification.constants';

export interface ErrorContext {
  component: string;
  method: string;
  userAction?: string;
}

@Injectable({ providedIn: 'root' })
export class ErrorHandlingService {
  constructor(private loggingService: LoggingService) {}

  handleError(error: any, context: ErrorContext, fallbackMessage?: string) {
    // Hata detaylarını logla
    this.loggingService.error(
      `Error in ${context.component}.${context.method}`,
      {
        error: error?.message || error,
        context,
        stack: error?.stack,
        timestamp: new Date().toISOString()
      }
    );

    // Kullanıcı dostu hata mesajı
    const userMessage = this.getUserFriendlyMessage(error, fallbackMessage);
    
    // Hata tipine göre farklı işlemler yap
    if (this.isNetworkError(error)) {
      this.handleNetworkError(context);
    } else if (this.isPermissionError(error)) {
      this.handlePermissionError(context);
    } else if (this.isValidationError(error)) {
      this.handleValidationError(context);
    }

    return userMessage;
  }

  private getUserFriendlyMessage(error: any, fallbackMessage?: string): string {
    // Bilinen hata mesajlarını kontrol et
    if (error?.message && ERROR_MESSAGES[error.message as keyof typeof ERROR_MESSAGES]) {
      return ERROR_MESSAGES[error.message as keyof typeof ERROR_MESSAGES];
    }

    // Genel hata mesajları
    if (error?.code === 'PERMISSION_DENIED') {
      return ERROR_MESSAGES.PERMISSION_DENIED;
    }

    if (error?.code === 'NETWORK_ERROR') {
      return 'İnternet bağlantısı hatası. Lütfen tekrar deneyin.';
    }

    // Fallback mesaj
    return fallbackMessage || 'Beklenmeyen bir hata oluştu. Lütfen tekrar deneyin.';
  }

  private isNetworkError(error: any): boolean {
    return error?.code === 'NETWORK_ERROR' || 
           error?.message?.includes('network') ||
           error?.message?.includes('connection');
  }

  private isPermissionError(error: any): boolean {
    return error?.code === 'PERMISSION_DENIED' ||
           error?.message?.includes('permission') ||
           error?.message?.includes('access');
  }

  private isValidationError(error: any): boolean {
    return error?.code === 'VALIDATION_ERROR' ||
           error?.message?.includes('validation') ||
           error?.message?.includes('invalid');
  }

  private handleNetworkError(context: ErrorContext) {
    this.loggingService.warn(`Network error handled for ${context.component}.${context.method}`);
    // Retry logic burada eklenebilir
  }

  private handlePermissionError(context: ErrorContext) {
    this.loggingService.warn(`Permission error handled for ${context.component}.${context.method}`);
    // Permission request logic burada eklenebilir
  }

  private handleValidationError(context: ErrorContext) {
    this.loggingService.warn(`Validation error handled for ${context.component}.${context.method}`);
    // Validation logic burada eklenebilir
  }

  // Retry mekanizması
  async withRetry<T>(
    operation: () => Promise<T>,
    maxRetries: number = 3,
    delay: number = 1000
  ): Promise<T> {
    let lastError: any;
    
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        return await operation();
      } catch (error) {
        lastError = error;
        
        if (attempt < maxRetries) {
          this.loggingService.warn(`Attempt ${attempt} failed, retrying in ${delay}ms...`);
          await this.delay(delay);
          delay *= 2; // Exponential backoff
        }
      }
    }
    
    throw lastError;
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
