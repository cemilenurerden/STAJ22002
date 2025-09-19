/**
 * Bildirim Sistemi Kullanım Örnekleri
 * 
 * Bu dosya, yeni oluşturulan bildirim sisteminin nasıl kullanılacağını gösterir.
 * Gerçek uygulamada bu dosyayı silebilirsiniz.
 */

import { LocalNotificationService } from './local-notification.service';
import { SettingsService } from './settings.service';
import { RiskService } from './risk.service';
import { PdfService } from './pdf.service';

// ============================================================================
// 1. BİLDİRİM AYARLARINI YÖNETME
// ============================================================================

export class NotificationUsageExamples {

  constructor(
    private notificationService: LocalNotificationService,
    private settingsService: SettingsService,
    private riskService: RiskService,
    private pdfService: PdfService
  ) {}

  // Ayarları yükle
  async loadNotificationSettings() {
    const settings = await this.settingsService.get();
    console.log('Mevcut bildirim ayarları:', settings);
    
    // Ayarları güncelle
    settings.routineReminderTime = '10:00';
    settings.routineReminderDays = [1, 3, 5]; // Pazartesi, Çarşamba, Cuma
    await this.settingsService.set(settings);
  }

  // ============================================================================
  // 2. RUTİN BİLDİRİMLERİ YÖNETME
  // ============================================================================

  // Rutin bildirimleri planla
  async scheduleRoutineNotifications() {
    // Hasta sayısı ile birlikte planla
    const patientCount = 15; // Bu değer gerçek hasta sayısından gelmeli
    await this.notificationService.scheduleRoutine(patientCount);
  }

  // Rutin bildirimleri iptal et
  async clearRoutineNotifications() {
    await this.notificationService.clearRoutine();
  }

  // ============================================================================
  // 3. KRİTİK BİLDİRİMLER GÖNDERME
  // ============================================================================

  // Ölçüm kaydederken risk kontrolü yap
  async checkAndNotifyRisk(patientData: any, measurements: any[]) {
    // Risk bayraklarını al
    const riskFlags = this.riskService.getRiskFlags(measurements);
    
    if (riskFlags.length > 0) {
      // En kritik riski bildir
      const criticalFlag = riskFlags.find(flag => flag.type === 'critical');
      if (criticalFlag) {
        const message = `${patientData.name}: ${criticalFlag.message}`;
        await this.notificationService.notifyCritical(message);
      }
    }
  }

  // Test bildirimi gönder
  async sendTestNotification() {
    await this.notificationService.sendTestNotification();
  }

  // ============================================================================
  // 4. RİSK ANALİZİ
  // ============================================================================

  // Hasta için risk değerlendirmesi yap
  analyzePatientRisk(measurements: any[]) {
    const riskFlags = this.riskService.getRiskFlags(measurements);
    const riskScore = this.riskService.calculateRiskScore(measurements);
    const riskSummary = this.riskService.getRiskSummary(measurements);
    
    console.log('Risk bayrakları:', riskFlags);
    console.log('Risk skoru:', riskScore);
    console.log('Risk özeti:', riskSummary);
    
    return { riskFlags, riskScore, riskSummary };
  }

  // ============================================================================
  // 5. PDF RAPORU OLUŞTURMA
  // ============================================================================

  // Hasta raporu PDF'i oluştur
  async createPatientReportPDF(patientData: any, measurements: any[]) {
    try {
      const filename = `Hasta_Raporu_${patientData.name}_${new Date().toISOString().split('T')[0]}.pdf`;
      await this.pdfService.exportPatientReport(patientData, measurements, filename);
      console.log('PDF raporu oluşturuldu:', filename);
    } catch (error) {
      console.error('PDF oluşturulurken hata:', error);
    }
  }

  // Mevcut HTML elementini PDF'e çevir
  async exportElementAsPDF(elementId: string, filename: string) {
    try {
      await this.pdfService.exportElementAsPdf(elementId, filename);
      console.log('Element PDF olarak dışa aktarıldı:', filename);
    } catch (error) {
      console.error('PDF dışa aktarımında hata:', error);
    }
  }

  // ============================================================================
  // 6. UYGULAMA AÇILIŞINDA YAPILACAKLAR
  // ============================================================================

  // Uygulama başlangıcında çağrılmalı
  async initializeNotificationSystem() {
    try {
      // Ayarları yükle
      const settings = await this.settingsService.get();
      
      // Rutin bildirimleri planla
      if (settings.routineReminderEnabled) {
        await this.notificationService.scheduleRoutine();
        console.log('Bildirim sistemi başlatıldı');
      }
    } catch (error) {
      console.error('Bildirim sistemi başlatılamadı:', error);
    }
  }

  // ============================================================================
  // 7. ÖLÇÜM KAYDETME ÖRNEĞİ
  // ============================================================================

  // Yeni ölçüm kaydederken
  async saveMeasurement(patientData: any, newMeasurement: any) {
    try {
      // 1. Ölçümü kaydet (bu kısım mevcut kodunuzda olmalı)
      // await this.patientService.addMeasurement(patientData.id, newMeasurement);
      
      // 2. Güncel ölçüm listesini al
      const allMeasurements: any[] = []; // Mevcut ölçümler + yeni ölçüm
      
      // 3. Risk kontrolü yap ve bildirim gönder
      await this.checkAndNotifyRisk(patientData, allMeasurements);
      
      // 4. Risk analizi sonuçlarını logla
      this.analyzePatientRisk(allMeasurements);
      
    } catch (error) {
      console.error('Ölçüm kaydedilirken hata:', error);
    }
  }
}

// ============================================================================
// KULLANIM ÖRNEKLERİ
// ============================================================================

/*
// Component'te kullanım:

export class PatientDetailPage {
  constructor(
    private notificationExamples: NotificationUsageExamples
  ) {}

  async ngOnInit() {
    // Bildirim sistemini başlat
    await this.notificationExamples.initializeNotificationSystem();
  }

  async saveNewMeasurement() {
    const patientData = { id: 1, name: 'Ahmet Yılmaz' };
    const newMeasurement = {
      dateISO: new Date().toISOString(),
      ageMonths: 6,
      weightKg: 7.2,
      lengthCm: 65,
      headCm: 42
    };

    await this.notificationExamples.saveMeasurement(patientData, newMeasurement);
  }

  async exportReport() {
    const patientData = { name: 'Ahmet Yılmaz' };
    const measurements = []; // Mevcut ölçümler
    
    await this.notificationExamples.createPatientReportPDF(patientData, measurements);
  }
}
*/
