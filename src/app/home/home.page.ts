import { Component, OnInit, OnDestroy } from '@angular/core';
import { NavController, AlertController } from '@ionic/angular';
import { ThemeService } from '../services/theme.service';
import { LanguageService } from '../services/language.service';
import { UIService } from '../services/ui.service';
import { UserProfileService } from '../services/user-profile.service';
import { UserProfile } from '../models/user-profile.model';
import { Subscription } from 'rxjs';


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit, OnDestroy {
  isMenuOpen = false;
  userProfile: UserProfile | null = null;
  activeTab = 'reports'; // Default to reports tab
  searchTerm = '';
  private themeSubscription!: Subscription;
  
  constructor(
    private navCtrl: NavController,
    private alertController: AlertController,
    private themeService: ThemeService,
    public languageService: LanguageService,
    private uiService: UIService,
    private userProfileService: UserProfileService
  ) {
    this.loadUserProfile();
  }

  ngOnInit() {
    // Component ilk yüklendiğinde
    
    // Subscribe to theme changes
    this.themeSubscription = this.themeService.darkMode$.subscribe();
  }

  // Tab bar functions
  setActiveTab(tabName: string) {
    this.activeTab = tabName;
    
    // Navigate based on tab selection
    if (tabName === 'home') {
      // Already on home page, just update active state
      this.activeTab = 'home';
    } 
  }

  goToPatientsList() {
    this.navCtrl.navigateForward('/patient-list');
  }

  openMenu() {
    this.isMenuOpen = true;
    document.body.classList.add('hide-tabbar');
  }

  closeMenu() {
    this.isMenuOpen = false;
    document.body.classList.remove('hide-tabbar');
  }

  ionViewDidEnter() {
    // Her sayfa görünür olduğunda çalışır
    this.checkMenuState();
  }

  ionViewWillEnter() {
    // Geri dönülen senaryolarda da menü durumunu kontrol et
    this.checkMenuState();
  }

  loadUserProfile() {
    this.userProfile = this.userProfileService.getUserProfile();
  }

  checkMenuState() {
    // Ayarlardan döndükten sonra menü açılması gerekiyor mu kontrol et
    const shouldOpenMenu = this.userProfileService.getMenuState();
    if (shouldOpenMenu) {
      // Menü durumunu temizle
      this.userProfileService.clearMenuState();
      // Menüyü hemen aç
      this.isMenuOpen = true;
      // Tabbar'ı gizle
      document.body.classList.add('hide-tabbar');
    }
  }

  getUserDisplayName(): string {
    return this.userProfileService.getUserDisplayName(this.userProfile);
  }

  getUserProfession(): string {
    return this.userProfileService.getUserProfession(this.userProfile);
  }

  private stripEmailDomain(value: string): string {
    return value && value.includes('@') ? value.split('@')[0] : value;
  }

  getCompactUserName(): string {
    // Prefer value typed on welcome slide
    const fromWelcomeUsername = (localStorage.getItem('welcomeUsername') || '').trim();
    const fromWelcomeEmail = (localStorage.getItem('welcomeEmail') || '').trim();
    const candidate = fromWelcomeUsername || fromWelcomeEmail || this.userProfile?.fullName || '';
    const compact = this.stripEmailDomain(candidate).trim();
    return compact || 'Kullanıcı';
  }

  goToSettings() {
    this.closeMenu();
    this.userProfileService.setMenuState(true);
    this.navCtrl.navigateForward('/settings');
  }



  goToCriticalPatients() {
    this.navCtrl.navigateForward('/critical-patient');
  }

  goToAddPage() {
    this.navCtrl.navigateForward('/add-patient');
  }

  goToPregnancyFollowUp() {
    this.navCtrl.navigateForward('/gebe-takip');
  }

  goToNotes() {
    this.navCtrl.navigateForward('/notes');
  }

  goToAbout() {
    this.closeMenu();
    this.userProfileService.setMenuState(true);
    this.navCtrl.navigateForward('/about');
  }

  goToUsageGuide() {
    this.closeMenu();
    this.userProfileService.setMenuState(true);
    this.navCtrl.navigateForward('/usage-guide');
  }

  goToContact() {
    this.closeMenu();
    this.userProfileService.setMenuState(true);
    this.navCtrl.navigateForward('/contact-page');
  }

  async confirmLogout() {
    const alert = await this.alertController.create({
      header: 'Çıkış Yap',
      message: 'Emin misiniz?',
      buttons: [
        {
          text: this.languageService.getText('cancel'),
          role: 'cancel'
        },
        {
          text: this.languageService.getText('logout'),
          cssClass: 'danger',
          handler: () => this.logout()
        }
      ]
    });
    await alert.present();
  }

  logout() {
    try {
      localStorage.removeItem('ACCOUNT');
      localStorage.removeItem('authenticationToken');
      localStorage.removeItem('Acount_Active_Time');
      localStorage.removeItem('welcomeUsername');
      localStorage.removeItem('welcomeEmail');
    } catch {}
    this.navCtrl.navigateRoot('/welcome?go=login');
  }

  // Arama fonksiyonları
  onSearchInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    const searchTerm = target.value.trim().toLowerCase();
    if (searchTerm) {
      this.uiService.searchInCards(searchTerm);
    } else {
      this.uiService.resetAllCards();
    }
  }

  ngOnDestroy() {
    if (this.themeSubscription) {
      this.themeSubscription.unsubscribe();
    }
    document.body.classList.remove('hide-tabbar');
  }

}