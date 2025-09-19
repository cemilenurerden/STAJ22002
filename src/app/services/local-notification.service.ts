import { Injectable } from '@angular/core';
import {
  LocalNotifications,
  LocalNotificationSchema,
  ScheduleOptions,
  PendingResult
} from '@capacitor/local-notifications';
import { SettingsService } from './settings.service';
import { LoggingService } from './logging.service';
import { ErrorHandlingService } from './error-handling.service';
import { NOTIFICATION_IDS, WEEKDAY_LABELS, ERROR_MESSAGES, SUCCESS_MESSAGES } from '../constants/notification.constants';

@Injectable({ providedIn: 'root' })
export class LocalNotificationService {
  constructor(
    private settings: SettingsService,
    private loggingService: LoggingService,
    private errorHandlingService: ErrorHandlingService
  ) {}

  private async ensurePermissions(): Promise<void> {
    try {
      // Web'de izin kontrolü yapma
      if (this.isWeb()) {
        this.loggingService.debug('Web ortamında - bildirim izinleri atlanıyor');
        return;
      }

      const permissions = await LocalNotifications.checkPermissions();
      if (permissions.display !== 'granted') {
        await LocalNotifications.requestPermissions();
      }
      
      // Android için kanal oluştur
      await LocalNotifications.createChannel?.({
        id: 'app',
        name: 'Uyarılar',
        importance: 4,
        description: 'Rutin ve kritik bildirimler'
      });
    } catch (error) {
      this.errorHandlingService.handleError(
        error,
        { component: 'LocalNotificationService', method: 'ensurePermissions' },
        'Bildirim izinleri alınırken hata oluştu'
      );
    }
  }

  // Web ortamında mı kontrol et
  private isWeb(): boolean {
    return typeof window !== 'undefined' && !!window.navigator && !!window.navigator.userAgent;
  }

  // Haftalık rutin hatırlatmalar
  async scheduleRoutine(patientCount?: number): Promise<void> {
    try {
      const settings = await this.settings.get();
      if (!settings.routineReminderEnabled) {
        return this.clearRoutine();
      }

      if (this.isWeb()) {
        this.loggingService.info('Web ortamında - rutin bildirimler simüle ediliyor');
        this.simulateWebRoutine(settings, patientCount);
        return;
      }

      await this.ensurePermissions();
      await this.clearRoutine();

      const [hour, minute] = settings.routineReminderTime.split(':').slice(0, 2).map(Number);
      
      const notifications = settings.routineReminderDays.map((weekday, index) => ({
        id: NOTIFICATION_IDS.ROUTINE_START + index,
        title: '🏥 Kontrol Zamanı',
        body: patientCount
          ? `Bugün ${patientCount} hastayı kontrol edebilirsiniz.`
          : 'Bugün hastalarınızı kontrol etmeyi unutmayın.',
        schedule: { 
          on: { 
            weekday: weekday + 1, 
            hour: hour, 
            minute: minute 
          }, 
          allowWhileIdle: true 
        },
        smallIcon: 'ic_stat_notification',
        channelId: 'app',
        sound: 'default'
      } as LocalNotificationSchema));

      const options: ScheduleOptions = { notifications };
      await LocalNotifications.schedule(options);
      
      this.loggingService.info(`${notifications.length} rutin bildirim planlandı`);
    } catch (error) {
      this.errorHandlingService.handleError(
        error,
        { component: 'LocalNotificationService', method: 'scheduleRoutine' },
        'Rutin bildirimler planlanırken hata oluştu'
      );
    }
  }

  async clearRoutine(): Promise<void> {
    try {
      const pending: PendingResult = await LocalNotifications.getPending();
      const routineIds = pending.notifications
        .filter(n => n.id >= NOTIFICATION_IDS.ROUTINE_START && n.id < NOTIFICATION_IDS.ROUTINE_END)
        .map(n => n.id);
      
      if (routineIds.length) {
        await LocalNotifications.cancel({ 
          notifications: routineIds.map(id => ({ id })) 
        });
        this.loggingService.info(`${routineIds.length} rutin bildirim iptal edildi`);
      }
    } catch (error) {
      this.errorHandlingService.handleError(
        error,
        { component: 'LocalNotificationService', method: 'clearRoutine' },
        'Rutin bildirimler iptal edilirken hata oluştu'
      );
    }
  }

  // Anında kritik uyarı
  async notifyCritical(message: string): Promise<void> {
    try {
      await this.ensurePermissions();
      
      const notification: LocalNotificationSchema = {
        id: Date.now() % 2147483647,
        title: '🚨 Kritik Uyarı',
        body: message,
        channelId: 'app',
        sound: 'default'
      };

      await LocalNotifications.schedule({
        notifications: [notification]
      });
      
      this.loggingService.info('Kritik bildirim gönderildi:', message);
    } catch (error) {
      this.errorHandlingService.handleError(
        error,
        { component: 'LocalNotificationService', method: 'notifyCritical' },
        'Kritik bildirim gönderilirken hata oluştu'
      );
    }
  }

  // Test bildirimi
  async sendTestNotification(): Promise<void> {
    try {
      if (this.isWeb()) {
        // Web'de tarayıcı bildirimi kullan
        await this.sendWebNotification();
        return;
      }

      await this.ensurePermissions();
      
      const notification: LocalNotificationSchema = {
        id: Date.now() % 2147483647,
        title: '🧪 Test Bildirimi',
        body: 'Bildirim sistemi çalışıyor!',
        channelId: 'app',
        sound: 'default'
      };

      await LocalNotifications.schedule({
        notifications: [notification]
      });
      
      this.loggingService.info('Test bildirimi gönderildi');
    } catch (error) {
      this.errorHandlingService.handleError(
        error,
        { component: 'LocalNotificationService', method: 'sendTestNotification' },
        'Test bildirimi gönderilirken hata oluştu'
      );
    }
  }

  // Web için tarayıcı bildirimi
  private async sendWebNotification(): Promise<void> {
    try {
      if ('Notification' in window) {
        if (Notification.permission === 'granted') {
          new Notification('🧪 Test Bildirimi', {
            body: 'Bildirim sistemi çalışıyor! (Web)',
            icon: '/assets/icon/favicon.png'
          });
          this.loggingService.info('Web test bildirimi gönderildi');
        } else if (Notification.permission !== 'denied') {
          const permission = await Notification.requestPermission();
          if (permission === 'granted') {
            new Notification('🧪 Test Bildirimi', {
              body: 'Bildirim sistemi çalışıyor! (Web)',
              icon: '/assets/icon/favicon.png'
            });
            this.loggingService.info('Web test bildirimi gönderildi');
          }
        }
      } else {
        this.loggingService.warn('Bu tarayıcı bildirimleri desteklemiyor');
      }
    } catch (error) {
      this.errorHandlingService.handleError(
        error,
        { component: 'LocalNotificationService', method: 'sendWebNotification' },
        'Web bildirimi gönderilirken hata oluştu'
      );
    }
  }

  // Web için rutin bildirim simülasyonu
  private simulateWebRoutine(settings: any, patientCount?: number): void {
    this.loggingService.info('🕐 Web rutin bildirim simülasyonu:');
    this.loggingService.info(`⏰ Saat: ${settings.routineReminderTime}`);
    this.loggingService.info(`📅 Günler: ${settings.routineReminderDays.map((d: number) => WEEKDAY_LABELS[d as keyof typeof WEEKDAY_LABELS] || 'Bilinmiyor').join(', ')}`);
    this.loggingService.info(`👥 Hasta sayısı: ${patientCount || 'Bilinmiyor'}`);
    this.loggingService.info('💡 Gerçek cihazda bu bildirimler otomatik olarak çalışacak');
  }

  // Tüm bildirimleri temizle
  async clearAll(): Promise<void> {
    try {
      await LocalNotifications.cancel({ notifications: [] });
      this.loggingService.info('Tüm bildirimler temizlendi');
    } catch (error) {
      this.errorHandlingService.handleError(
        error,
        { component: 'LocalNotificationService', method: 'clearAll' },
        'Bildirimler temizlenirken hata oluştu'
      );
    }
  }
}
