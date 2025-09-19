import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { NotificationSettings } from '../models/notification-settings';
import { DEFAULT_SETTINGS, ERROR_MESSAGES } from '../constants/notification.constants';
import { LoggingService } from './logging.service';
import { ErrorHandlingService } from './error-handling.service';

const STORAGE_KEY = 'notification_settings_v1';

@Injectable({ providedIn: 'root' })
export class SettingsService {
  constructor(
    private loggingService: LoggingService,
    private errorHandlingService: ErrorHandlingService
  ) {}

  async get(): Promise<NotificationSettings> {
    try {
      this.loggingService.debug('Ayarlar yükleniyor...');
      const result = await Preferences.get({ key: STORAGE_KEY });
      const settings = result.value ? JSON.parse(result.value) : DEFAULT_SETTINGS;
      this.loggingService.debug('Ayarlar başarıyla yüklendi', settings);
      return settings;
    } catch (error) {
      const errorMessage = this.errorHandlingService.handleError(
        error,
        { component: 'SettingsService', method: 'get' },
        ERROR_MESSAGES.SETTINGS_LOAD
      );
      this.loggingService.error('Ayarlar yüklenirken hata:', errorMessage);
      return DEFAULT_SETTINGS;
    }
  }

  async set(settings: NotificationSettings): Promise<void> {
    try {
      this.loggingService.debug('Ayarlar kaydediliyor...', settings);
      await Preferences.set({ key: STORAGE_KEY, value: JSON.stringify(settings) });
      this.loggingService.info('Ayarlar başarıyla kaydedildi');
    } catch (error) {
      const errorMessage = this.errorHandlingService.handleError(
        error,
        { component: 'SettingsService', method: 'set' },
        ERROR_MESSAGES.SETTINGS_SAVE
      );
      this.loggingService.error('Ayarlar kaydedilirken hata:', errorMessage);
      throw error;
    }
  }

  async resetToDefaults(): Promise<void> {
    this.loggingService.info('Ayarlar varsayılan değerlere sıfırlanıyor');
    await this.set(DEFAULT_SETTINGS);
  }
}
