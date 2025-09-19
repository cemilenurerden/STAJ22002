import { Component, OnInit } from '@angular/core';
import { NavController, ToastController } from '@ionic/angular';
import { LanguageService } from '../../../services/language.service';
import { Capacitor } from '@capacitor/core';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.page.html',
  styleUrls: ['./contact.page.scss'],
  standalone: false,
})
export class ContactPage implements OnInit {
  feedbackMessage = '';

  constructor(
    private navCtrl: NavController,
    private toastController: ToastController,
    public languageService: LanguageService
  ) {}

  ngOnInit(): void {}

  goBack(): void {
    localStorage.setItem('shouldOpenMenu', 'true');
    this.navCtrl.navigateBack('/home');
  }

  async sendFeedback(): Promise<void> {
    const message = (this.feedbackMessage || '').trim();
    if (!message) {
      await this.showToast(this.languageService.getText('enterMessage')); 
      return;
    }

    // Save feedback message to localStorage
    const feedbackData = {
      message: message,
      timestamp: new Date().toISOString(),
      id: Date.now().toString()
    };

    // Get existing feedback from localStorage
    const existingFeedback = localStorage.getItem('feedbackMessages');
    let feedbackArray = existingFeedback ? JSON.parse(existingFeedback) : [];
    
    // Add new feedback
    feedbackArray.push(feedbackData);
    
    // Save back to localStorage
    localStorage.setItem('feedbackMessages', JSON.stringify(feedbackArray));

    await this.showToast(this.languageService.getText('feedbackSaved'));
    this.feedbackMessage = '';
  }

  private async showToast(message: string): Promise<void> {
    const toast = await this.toastController.create({
      message,
      duration: 2000,
      position: 'top'
    });
    await toast.present();
  }

  showAllFeedbackInConsole(): void {
    const existingFeedback = localStorage.getItem('feedbackMessages');
    const feedbackArray = existingFeedback ? JSON.parse(existingFeedback) : [];
    
    if (feedbackArray.length === 0) {
      console.log('📝 Henüz hiç geri bildirim kaydedilmemiş.');
      return;
    }
    
    console.log('📝 TÜM KAYDEDİLEN GERİ BİLDİRİMLER:');
    console.log('=====================================');
    
    feedbackArray.forEach((feedback: any, index: number) => {
      const date = new Date(feedback.timestamp).toLocaleString('tr-TR');
      console.log(`\n🔸 Geri Bildirim ${index + 1}:`);
      console.log(`   ID: ${feedback.id}`);
      console.log(`   Mesaj: ${feedback.message}`);
      console.log(`   Tarih: ${date}`);
      console.log(`   Timestamp: ${feedback.timestamp}`);
    });
    
    console.log('\n=====================================');
    console.log(`📊 Toplam ${feedbackArray.length} geri bildirim bulundu.`);
    
    
  }

  dialPhone(): void {
    const phoneNumber = '+905519541827';
    const telUrl = `tel:${phoneNumber}`;

    try {
      if (Capacitor.isNativePlatform()) {
        // Native platform (Android/iOS) — navigating should open dialer
        window.location.href = telUrl;
      } else {
        // Web fallback — try both href change and a programmatic anchor click
        window.location.href = telUrl;
        setTimeout(() => {
          const a = document.createElement('a');
          a.href = telUrl;
          a.style.display = 'none';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
        }, 0);
      }
    } catch (error) {
      console.error('Dial error:', error);
      this.showToast('Arama başlatılamadı. Lütfen bir mobil cihazda deneyin.');
    }
  }
}


