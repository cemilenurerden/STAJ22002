import { Component, OnInit } from '@angular/core';
import { ThemeService } from './services/theme.service';
import { LocalNotificationService } from './services/local-notification.service';
import { SettingsService } from './services/settings.service';
import { account, Kurumlar, settings } from './pages';
import { C_Utils } from './providers/utils/utils';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { ActionSheetController, ModalController, Platform, LoadingController, Config, AlertController, NavController, MenuController } from '@ionic/angular';
import { Api } from './providers/api/api';
import { CryptoService } from './providers/utils/encrypt';
import { ServiceList } from './providers/serviceManager/serviceList';
import { ServiceManager } from './providers/serviceManager/serviceManager';
import { ModalRadioPage } from './pages/modal-radio/modal-radio.page';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent implements OnInit {
   kurumlar_ = Kurumlar;
  constructor(
    private themeService: ThemeService,
    private notificationService: LocalNotificationService,
    private settingsService: SettingsService,
    public actionSheetCtrl: ActionSheetController,
    public modalController: ModalController,
    public serviceManager: ServiceManager,
    public platform: Platform,
    public serviceList: ServiceList,
    public loadingCtrl: LoadingController,
    public config: Config,
    public c_Utils: C_Utils,
    public api: Api,
    public cryptoService: CryptoService,
    public http2: HttpClient,
    public alertCtrl: AlertController,
    public navController: NavController,
    public router: Router,
    public menuCtrl: MenuController,
    private translate: TranslateService
  ) {}

  async ngOnInit() {
    // Theme service will automatically initialize and apply the saved theme
    
    // Translate service'i başlat
    this.translate.setDefaultLang('tr');
    this.translate.use('tr');
    
    // Bildirim sistemini başlat
    try {
      await this.initializeNotificationSystem();
    } catch (error) {
      console.error('Bildirim sistemi başlatılırken hata:', error);
    }

    // Uygulama açılışında ilk sayfa olarak "welcome" gelsin (kurum seçilmemişse)
    try {
      if (!settings.KURUM_KODU || String(settings.KURUM_KODU).trim() === '') {
        this.router.navigate(['/welcome'], { replaceUrl: true });
      }
    } catch {}
  }

  private async initializeNotificationSystem() {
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

    async getCreateSessionSW() {
    const loading = await this.loadingCtrl.create({
      message: 'Oturum Açılıyor',
      spinner: 'circles' // Optional: you can specify the type of spinner here
    });
    await loading.present();
    const url = `api/createSession?organizationCode=${settings.KURUM_KODU}&tgt=${account.tgt}&username=${account.username}&service=localhost`;
    this.api.get(url).subscribe(
      async (response: any) => {
        await loading.dismiss();
        const data = response;
        if (data.status === 200 || data.status === 201) {
          account.cookie = data.body.cookie;
          localStorage.setItem('ACCOUNT', JSON.stringify(account));
          // this.getPersonelBilgilerByUsername();
          // Kurum seçimi ve oturum oluşturma başarıyla tamamlandıktan sonra
          // kullanıcıyı karşılama sayfasının son adımına yönlendir
          localStorage.setItem('welcomeGo', 'last');
          this.router.navigate(['/welcome'], { queryParams: { go: 'last' }, replaceUrl: true });
        } else {
          this.navController.navigateRoot("/home");
        }
      },
      async (error:any) => {
        await loading.dismiss();
        this.c_Utils.GetToast(JSON.stringify(error), 'middle', 3000, false);
      }
    );
  }

  async secKurum() {
    const modal = await this.modalController.create({
      component: ModalRadioPage,
      componentProps: {
        data: this.kurumlar_,
        pageTitle: 'KURUM SEÇİNİZ',
        textField: 'organizationName',
        valField: 'organizationId',
        selectVal: this.c_Utils.find_in_object(this.kurumlar_, { isActive: true })[0]?.organizationId || null
      },
      cssClass: 'custom-modal',
      backdropDismiss: false,
      showBackdrop: true,

    });
    modal.onDidDismiss().then(({ data }) => {
      if (data) {
        this.c_Utils.find_in_object(this.kurumlar_, { isActive: true }).forEach((element: { isActive: boolean; }) => {
          element.isActive = false;
        });
        const kurum = this.c_Utils.find_in_object(this.kurumlar_, { organizationId: data.organizationId });
        if (kurum.length > 0) {
          kurum[0].isActive = true;
          setTimeout(() => {
            localStorage.setItem('KURUM_LIST', JSON.stringify(this.kurumlar_));
          }, 60);
          settings.KURUM_KODU = kurum[0].organizationCode.toString();
          settings.KURUM_ID = kurum[0].organizationId.toString();
          // Seçildiği anda karşılama sayfasının son adımına geçir
          localStorage.setItem('welcomeGo', 'last');
          this.router.navigate(['/welcome'], { queryParams: { go: 'last' } });
          // Ardından oturumu oluştur
          this.getCreateSessionSW();
        } else {
          this.c_Utils.GetToast('Kurum Seçiminde, Hata ile karşılaşıldı !!', 'middle', 3000, false);
        }
      }
    });
    await modal.present();
  }
}
