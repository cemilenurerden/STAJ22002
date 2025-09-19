# 🔔 MediPercentAI Bildirim Sistemi

Bu proje, backend olmadan tamamen frontend'de çalışan kapsamlı bir bildirim sistemi içerir.

## 🚀 Özellikler

### ✅ Tamamlanan Özellikler
- **Yerel Bildirimler**: Cihaz içi bildirim sistemi
- **Rutin Hatırlatmalar**: Haftalık hasta kontrol hatırlatmaları
- **Kritik Uyarılar**: Risk tespit edildiğinde anında bildirimler
- **Risk Analizi**: Cihaz içi AI/risk hesaplamaları
- **PDF Üretimi**: Hasta raporları için PDF export
- **Ayarlar Yönetimi**: Bildirim tercihleri ve zamanlama
- **Test Araçları**: Bildirim sistemini test etme

### 🔧 Teknik Detaylar
- **Ionic + Angular**: Modern hybrid mobil uygulama
- **Capacitor**: Native özellikler için
- **Local Notifications**: Yerel bildirimler
- **Preferences**: Ayarları yerelde saklama
- **html2canvas + jsPDF**: PDF üretimi

## 📦 Kurulum

### 1. Paketleri Yükle
```bash
npm install @capacitor/local-notifications @capacitor/preferences html2canvas jspdf
```

### 2. Capacitor Sync (Opsiyonel)
```bash
npx cap sync
```

## 🏗️ Proje Yapısı

```
src/app/
├── models/
│   ├── notification-settings.ts      # Bildirim ayarları interface
│   └── measurement.ts               # Ölçüm modeli
├── services/
│   ├── settings.service.ts          # Ayarları yönetme
│   ├── local-notification.service.ts # Yerel bildirimler
│   ├── risk.service.ts              # Risk analizi
│   ├── pdf.service.ts               # PDF üretimi
│   └── notification-usage-examples.ts # Kullanım örnekleri
└── pages/
    └── notification-settings/       # Bildirim ayarları sayfası
        ├── notification-settings.page.ts
        ├── notification-settings.page.html
        ├── notification-settings.page.scss
        └── notification-settings-routing.module.ts
```

## 🎯 Kullanım

### 1. Bildirim Ayarları
```typescript
import { SettingsService } from './services/settings.service';

constructor(private settingsService: SettingsService) {}

// Ayarları yükle
const settings = await this.settingsService.get();

// Ayarları güncelle
settings.routineReminderTime = '10:00';
await this.settingsService.set(settings);
```

### 2. Rutin Bildirimler
```typescript
import { LocalNotificationService } from './services/local-notification.service';

constructor(private notificationService: LocalNotificationService) {}

// Rutin bildirimleri planla
await this.notificationService.scheduleRoutine(15); // 15 hasta

// Rutin bildirimleri iptal et
await this.notificationService.clearRoutine();
```

### 3. Kritik Uyarılar
```typescript
// Risk tespit edildiğinde
await this.notificationService.notifyCritical('Hasta: Kilo artış hızı düşük');

// Test bildirimi
await this.notificationService.sendTestNotification();
```

### 4. Risk Analizi
```typescript
import { RiskService } from './services/risk.service';

constructor(private riskService: RiskService) {}

// Risk bayraklarını al
const riskFlags = this.riskService.getRiskFlags(measurements);

// Risk skorunu hesapla
const riskScore = this.riskService.calculateRiskScore(measurements);

// Risk özetini al
const riskSummary = this.riskService.getRiskSummary(measurements);
```

### 5. PDF Raporu
```typescript
import { PdfService } from './services/pdf.service';

constructor(private pdfService: PdfService) {}

// Hasta raporu PDF'i oluştur
await this.pdfService.exportPatientReport(patientData, measurements);

// HTML elementini PDF'e çevir
await this.pdfService.exportElementAsPdf('raporView', 'rapor.pdf');
```

## ⚙️ Konfigürasyon

### Bildirim Ayarları
```typescript
interface NotificationSettings {
  routineReminderEnabled: boolean;      // Rutin hatırlatmalar
  routineReminderTime: string;          // "09:30" formatında
  routineReminderDays: number[];        // [1,4] = Pazartesi, Perşembe
  criticalLocalAlertsEnabled: boolean;  // Kritik uyarılar
}
```

### Varsayılan Ayarlar
- **Rutin Hatırlatma**: Pazartesi ve Perşembe 09:30
- **Kritik Uyarılar**: Etkin
- **Bildirim Kanalı**: "Uyarılar" (Android)

## 🔍 Risk Analizi Kuralları

### Kilo Kontrolü
- Yaş aylarına göre minimum kilo eşikleri
- Aylık kilo artış hızı kontrolü
- Düşük kilo tespiti

### Boy Kontrolü
- Yaş aylarına göre minimum boy eşikleri
- Aylık boy uzama hızı kontrolü

### Baş Çevresi Kontrolü
- Yaş aylarına göre minimum baş çevresi
- Aylık büyüme hızı kontrolü

### Risk Seviyeleri
- **Düşük**: 0-30 puan
- **Orta**: 31-60 puan  
- **Yüksek**: 61-100 puan

## 📱 Mobil Uygulama

### Android
- Bildirim kanalı otomatik oluşturulur
- Yüksek öncelikli bildirimler
- Ses ve titreşim desteği

### iOS
- Standart iOS bildirimleri
- Uygulama açıkken de bildirim

## 🚨 Hata Yönetimi

### İzin Kontrolü
```typescript
// Bildirim izinlerini kontrol et
const permissions = await LocalNotifications.checkPermissions();
if (permissions.display !== 'granted') {
  await LocalNotifications.requestPermissions();
}
```

### Hata Yakalama
```typescript
try {
  await this.notificationService.scheduleRoutine();
} catch (error) {
  console.error('Bildirim planlanırken hata:', error);
  // Kullanıcıya bilgi ver
}
```

## 🔧 Geliştirme

### Yeni Risk Kuralı Ekleme
```typescript
// risk.service.ts içinde
private checkNewRule(measurement: Measurement): RiskFlags[] {
  const flags: RiskFlags[] = [];
  
  // Yeni kural mantığı
  if (/* koşul */) {
    flags.push({
      type: 'warning',
      message: 'Yeni risk tespit edildi',
      severity: 3
    });
  }
  
  return flags;
}
```

### Yeni Bildirim Türü
```typescript
// local-notification.service.ts içinde
async sendCustomNotification(title: string, body: string) {
  await this.ensurePermissions();
  
  await LocalNotifications.schedule({
    notifications: [{
      id: Date.now() % 2147483647,
      title,
      body,
      channelId: 'app'
    }]
  });
}
```

## 📋 Test Listesi

- [ ] Uygulama açılışında bildirim sistemi başlıyor
- [ ] Rutin hatırlatmalar planlanıyor
- [ ] Test bildirimi gönderiliyor
- [ ] Kritik uyarılar çalışıyor
- [ ] Ayarlar kaydediliyor ve yükleniyor
- [ ] PDF raporu oluşturuluyor
- [ ] Risk analizi doğru çalışıyor

## 🐛 Bilinen Sorunlar

1. **Capacitor Sync**: İlk kurulumda gerekli olabilir
2. **İzinler**: Android'de manuel izin verilmesi gerekebilir
3. **PDF**: Büyük HTML elementlerinde performans sorunu olabilir

## 🔮 Gelecek Özellikler

- [ ] WHO z-score hesaplamaları
- [ ] Gelişmiş grafik analizi
- [ ] Çoklu dil desteği
- [ ] Cloud backup (opsiyonel)
- [ ] Push notification (backend gerekli)

## 📞 Destek

Herhangi bir sorun yaşarsanız:
1. Console loglarını kontrol edin
2. Bildirim izinlerini kontrol edin
3. Capacitor plugin'lerinin kurulu olduğundan emin olun

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

---

**Not**: Bu sistem tamamen frontend'de çalışır ve internet bağlantısı gerektirmez. Tüm veriler cihazda saklanır.
