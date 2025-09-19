import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SettingsService } from '../../../services/settings.service';
import { LocalNotificationService } from '../../../services/local-notification.service';
import { NotificationSettings } from '../../../models/notification-settings';
import { WEEKDAYS, WEEKDAY_LABELS, DEFAULT_SETTINGS } from '../../../constants/notification.constants';
import { LoggingService } from '../../../services/logging.service';
import { Router } from '@angular/router'; 

@Component({
  selector: 'app-notification-settings',
  templateUrl: './notification-settings.page.html',
  styleUrls: ['./notification-settings.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class NotificationSettingsPage implements OnInit {
  
  settings: NotificationSettings = { ...DEFAULT_SETTINGS };

  weekdays: { value: number; label: string; checked: boolean }[] = Object.entries(WEEKDAY_LABELS).map(([key, label]) => ({
    value: parseInt(key),
    label,
    checked: false
  }));

  constructor(
    private settingsService: SettingsService,
    private notificationService: LocalNotificationService,
    private loggingService: LoggingService,
    private router: Router
  ) {}

  async ngOnInit() {
    this.loggingService.debug('ngOnInit başladı');
    this.loggingService.debug('Başlangıç weekdays:', this.weekdays);
    
    await this.loadSettings();
    this.loggingService.debug('Ayarlar yüklendi, güncelleme yapılıyor...');
    
    this.updateWeekdayChecks();
    this.loggingService.debug('ngOnInit tamamlandı');
  }

  async loadSettings() {
    try {
      this.loggingService.debug('Ayarlar yükleniyor...');
      this.settings = await this.settingsService.get();
      this.loggingService.debug('Yüklenen ayarlar:', this.settings);
      this.loggingService.debug('Rutin günler:', this.settings.routineReminderDays);
    } catch (error) {
      this.loggingService.error('Ayarlar yüklenirken hata:', error);
    }
  }

  updateWeekdayChecks() {
    this.loggingService.debug('Güncelleme öncesi ayarlar:', this.settings);
    this.loggingService.debug('Güncelleme öncesi weekdays:', this.weekdays);
    
    this.weekdays.forEach(day => {
      const wasChecked = day.checked;
      day.checked = this.settings.routineReminderDays.includes(day.value);
      
      if (wasChecked !== day.checked) {
        this.loggingService.debug(`${day.label} güncelleme: ${wasChecked} → ${day.checked} (value: ${day.value})`);
      }
    });
    
    this.loggingService.debug('Güncelleme sonrası weekdays:', this.weekdays);
  }

  onWeekdayChange(weekday: { value: number; label: string; checked: boolean }) {
    // Checkbox'ın yeni durumunu al (event'ten)
    const isChecked = !weekday.checked; // Toggle yapıldığı için tersi
    
    this.loggingService.debug('Gün değişikliği:', weekday.label, 'eski checked:', weekday.checked, 'yeni checked:', isChecked);
    
    if (isChecked) {
      // Gün işaretlendi
      if (!this.settings.routineReminderDays.includes(weekday.value)) {
        this.settings.routineReminderDays.push(weekday.value);
        this.loggingService.debug('Gün eklendi:', weekday.label);
      }
    } else {
      // Gün işareti kaldırıldı
      this.settings.routineReminderDays = this.settings.routineReminderDays
        .filter(day => day !== weekday.value);
      this.loggingService.debug('Gün çıkarıldı:', weekday.label);
    }
    
    // En az bir gün seçili olmalı
    if (this.settings.routineReminderDays.length === 0) {
      this.settings.routineReminderDays.push(weekday.value);
      this.loggingService.debug('En az bir gün gerekli, gün geri eklendi:', weekday.label);
    }
    
    // weekdays array'ini güncelle
    weekday.checked = isChecked;
    
    this.loggingService.debug('Güncel günler:', this.settings.routineReminderDays);
    
    // Değişiklikleri otomatik kaydet
    this.saveSettings();
  }

  async saveSettings() {
    try {
      this.loggingService.debug('Ayarlar kaydediliyor:', this.settings);
      
      await this.settingsService.set(this.settings);
      this.loggingService.info('Ayarlar başarıyla kaydedildi');
      
      // Rutin bildirimleri yeniden planla
      if (this.settings.routineReminderEnabled) {
        await this.notificationService.scheduleRoutine();
      } else {
        await this.notificationService.clearRoutine();
      }
      
      this.showSuccessMessage('Ayarlar kaydedildi!');
    } catch (error) {
      this.loggingService.error('Ayarlar kaydedilirken hata:', error);
      this.showErrorMessage('Ayarlar kaydedilirken hata oluştu');
    }
  }

  private async showSuccessMessage(message: string) {
    // Implement Ionic Toast or similar for success messages
    this.loggingService.info('SUCCESS:', message);
  }

  private async showErrorMessage(message: string) {
    // Implement Ionic Toast or similar for error messages
    this.loggingService.error('ERROR:', message);
  }

  goBack() {
    this.router.navigate(['/settings']);
  }
}
