import { Component, OnInit, OnDestroy } from '@angular/core';
import { NavController, ActionSheetController } from '@ionic/angular';
import { ThemeService } from '../../../services/theme.service';
import { LanguageService } from '../../../services/language.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  standalone: false,
})
export class SettingsPage implements OnInit, OnDestroy {
  notificationsEnabled = true; // Default olarak açık
  selectedLanguage = 'tr'; // Varsayılan dil
  darkModeEnabled = false; // Default olarak açık mod
  selectedFontSize = 'medium'; // Varsayılan yazı boyutu
  private themeSubscription!: Subscription;

  constructor(
    private navCtrl: NavController,
    private actionSheetCtrl: ActionSheetController,
    private themeService: ThemeService,
    public languageService: LanguageService
  ) { }

  ngOnInit() {
    // Kaydedilmiş yazı boyutunu yükle
    const savedFontSize = localStorage.getItem('fontSize');
    if (savedFontSize) {
      this.selectedFontSize = savedFontSize;
      this.applyFontScale(savedFontSize);
    }

    // Kaydedilmiş dili yükle
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage) {
      this.selectedLanguage = savedLanguage;
    }

    // Theme service'den dark mode durumunu al
    this.darkModeEnabled = this.themeService.isDarkMode();
    
    // Theme değişikliklerini dinle
    this.themeSubscription = this.themeService.darkMode$.subscribe(
      isDark => this.darkModeEnabled = isDark
    );
  }

  goBack() {
    // Menü açık olduğunu localStorage'a kaydet
    localStorage.setItem('shouldOpenMenu', 'true');
    // Hemen home sayfasına git
    this.navCtrl.navigateRoot('/home');
  }

  showNotificationSettings() {
    // Bildirim ayarları sayfasına git
    this.navCtrl.navigateForward('/settings/notification-settings');
  }

  toggleDarkMode() {
    this.themeService.toggleTheme();
  }

  setLanguage(language: string) {
    this.selectedLanguage = language;
    this.languageService.setLanguage(language);
  }

  setFontSize(size: string) {
    this.selectedFontSize = size;
    // localStorage'a kaydet
    localStorage.setItem('fontSize', size);
    // Yüzde tabanlı boyutlandırma uygula
    this.applyFontScale(size);
  }

  getFontSizeText(): string {
    switch(this.selectedFontSize) {
      case 'small': return this.languageService.getText('small');
      case 'medium': return this.languageService.getText('medium');
      case 'large': return this.languageService.getText('large');
      default: return this.languageService.getText('medium');
    }
  }

  private applyFontScale(size: string) {
    const root = document.documentElement;
    let scale = 1;
    
    switch(size) {
      case 'small':
        scale = 0.75; // %25 küçültme
        break;
      case 'medium':
        scale = 1; // Normal boyut
        break;
      case 'large':
        scale = 1.25; // %25 büyütme
        break;
    }
    
    // Tüm yazı boyutlarını oranla
    root.style.setProperty('--font-scale', scale.toString());
    
    // Ana boyutları ayarla
    const baseFontSize = 16 * scale;
    root.style.setProperty('--font-size-base', `${baseFontSize}px`);
    root.style.setProperty('--font-size-large', `${20 * scale}px`);
    root.style.setProperty('--font-size-small', `${14 * scale}px`);
    root.style.setProperty('--font-size-title', `${24 * scale}px`);
    root.style.setProperty('--font-size-subtitle', `${18 * scale}px`);
  }

  async showFontSizeOptions() {
    const actionSheet = await this.actionSheetCtrl.create({
      header: this.languageService.getText('selectFontSize'),
      cssClass: 'font-size-action-sheet',
      buttons: [
        {
          text: this.languageService.getText('small'),
          icon: 'contract-outline',
          cssClass: this.selectedFontSize === 'small' ? 'selected-font-size' : '',
          handler: () => {
            this.setFontSize('small');
          }
        },
        {
          text: this.languageService.getText('medium'),
          icon: 'text-outline',
          cssClass: this.selectedFontSize === 'medium' ? 'selected-font-size' : '',
          handler: () => {
            this.setFontSize('medium');
          }
        },
        {
          text: this.languageService.getText('large'),
          icon: 'expand-outline',
          cssClass: this.selectedFontSize === 'large' ? 'selected-font-size' : '',
          handler: () => {
            this.setFontSize('large');
          }
        },
        {
          text: this.languageService.getText('cancel'),
          icon: 'close',
          role: 'cancel'
        }
      ]
    });

    await actionSheet.present();
  }

  async showLanguageOptions() {
    const actionSheet = await this.actionSheetCtrl.create({
      header: this.languageService.getText('selectLanguage'),
      cssClass: 'language-action-sheet',
      buttons: [
        {
          text: this.languageService.getLanguageDisplayName('tr'),
          icon: 'language',
          cssClass: this.selectedLanguage === 'tr' ? 'selected-language' : '',
          handler: () => {
            this.setLanguage('tr');
          }
        },
        {
          text: this.languageService.getLanguageDisplayName('en'),
          icon: 'language',
          cssClass: this.selectedLanguage === 'en' ? 'selected-language' : '',
          handler: () => {
            this.setLanguage('en');
          }
        },
        {
          text: this.languageService.getLanguageDisplayName('de'),
          icon: 'language',
          cssClass: this.selectedLanguage === 'de' ? 'selected-language' : '',
          handler: () => {
            this.setLanguage('de');
          }
        },
        {
          text: this.languageService.getLanguageDisplayName('ru'),
          icon: 'language',
          cssClass: this.selectedLanguage === 'ru' ? 'selected-language' : '',
          handler: () => {
            this.setLanguage('ru');
          }
        },
        {
          text: this.languageService.getLanguageDisplayName('ar'),
          icon: 'language',
          cssClass: this.selectedLanguage === 'ar' ? 'selected-language' : '',
          handler: () => {
            this.setLanguage('ar');
          }
        },
        {
          text: this.languageService.getText('cancel'),
          icon: 'close',
          role: 'cancel'
        }
      ]
    });

    await actionSheet.present();
  }





  ngOnDestroy() {
    if (this.themeSubscription) {
      this.themeSubscription.unsubscribe();
    }
  }

}
