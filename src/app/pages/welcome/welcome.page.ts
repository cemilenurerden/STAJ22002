import { Component, AfterViewInit, ChangeDetectorRef, HostListener } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { LoadingController, NavController } from '@ionic/angular';
import { Api } from '../../providers/api/api';
import { account, Kurumlar, settings, appName } from '..';
import * as moment from 'moment';
import { NotificationService } from 'src/generalServices/NotificationService';
import { C_Utils } from 'src/app/providers/utils/utils';
import { AppComponent } from 'src/app/app.component';

@Component({
  selector: 'app-welcome',
  templateUrl: './welcome.page.html',
  styleUrls: ['./welcome.page.scss'],
  standalone: false,
})
export class WelcomePage implements AfterViewInit {
  currentSlide = 0;
  totalSlides = 3;
  translateX = 0;

  // Form fields (old)
  fullName = '';
  selectedProfession = '';
  selectedHospital = '';
  kurumlar_ = Kurumlar;

  // Login fields (new)
  email: string = '';
  password: string = '';
  rememberMe: boolean = false;
  username: string = '';
  // securityCode kaldırıldı
  private isSubmitting: boolean = false;

  // ion-select action sheet için özel class
  actionSheetOpts = {
    header: 'Hastane',
    cssClass: 'hospital-sheet'
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private nav: NavController,
    private cdr: ChangeDetectorRef,
    public api: Api,
    public loadingCtrl: LoadingController,
    public notificationService: NotificationService,
    public c_utils: C_Utils,
    public myApp: AppComponent
  ) {
    // Query param değişikliklerine tepki ver (sayfa yeniden yaratılmadan)
    this.route.queryParamMap.subscribe(params => {
      const goParam = params.get('go');
      if (goParam === 'last') {
        // UI hazır olduğundan emin olmak için kısa bir gecikme ile son slayta geç
        setTimeout(() => this.goToSlide(this.totalSlides - 1), 0);
      } else if (goParam === 'login') {
        // Giriş bölümüne (slide 2) yönlendir
        setTimeout(() => this.goToSlide(1), 0);
      }
    });
  }

  ionViewWillEnter() {
    this.loadData();
    this.updateSlidePosition();
    // Seçim sonrası son slayta zıplamak için ek güvence
    const goFlag = localStorage.getItem('welcomeGo');
    if (goFlag === 'last') {
      this.goToSlide(this.totalSlides - 1);
      localStorage.removeItem('welcomeGo');
    }
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.updateSlidePosition();
      this.cdr.detectChanges();
    }, 0);
  }

  @HostListener('window:resize')
  onResize() {
    this.updateSlidePosition();
  }

  loadData() {
    console.log('Veriler yeniden yüklendi');
    // API çağrısı vs.
  }

  ionViewDidEnter() {
    // Kurum seçiminden sonra welcome?go=last ile gelirsek son slayta atla
    const goParam = this.route.snapshot.queryParamMap.get('go');
    const goFlag = localStorage.getItem('welcomeGo');
    if (goParam === 'last' || goFlag === 'last') {
      this.goToSlide(this.totalSlides - 1);
      // bayrak tüketildi
      localStorage.removeItem('welcomeGo');
    } else if (goParam === 'login') {
      // Giriş bölümüne (slide 2) yönlendir
      this.goToSlide(1);
    }
  }

  login(){
    if (this.username && this.password) {
      this.postCasTicket();
    } else {
      this.notificationService.showError('Kullanıcı adı ve Şifre girişi yapmalısınız', 'middle');
    }
  }

  async postCasTicket() {
    // İnternet bağlantısı kontrolü
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      this.notificationService.showError('İnternet bağlantısı bulunamadı', 'middle');
      return;
    }
    if (this.isSubmitting) {
      return;
    }
    this.isSubmitting = true;
    const loading = await this.loadingCtrl.create({
      message: 'Bilgileriniz Sorgulanıyor  Lütfen Bekleyiniz...'
    });
  
   
  
    loading.present();

    // Kullanıcı adı/şifreyi global account nesnesine yansıt
    account.username = this.username;
    account.password = this.password;

    const erisimLog = {
      corX: "",
      corY: "",
      hastaId: 0,
      ip: '0:0:0:0:0:0:0:2',
      isletimSistemi: 'browser',
      kullaniciId: 0,
      mac: '-',
      marka: '-',
      merkezId: 0,
      model: this.username || '-',
      oturumBilgi: this.username || '-',
      oturumDurumu: 0,
      sehir: '-',
      tarih: moment(new Date()).format('YYYY-MM-DDTHH:mm:ss.SSSZ'),
      uid: '-',
      ulke: 'Tr',
      uygulamaAdi: appName
    };

    this.api.post("/api/cas-tgt", {
      username: this.username,
      password: this.password,
      erisimLog: erisimLog
    }).subscribe(
      async (response: any) => {
        const data = response;
        loading.dismiss();
        this.isSubmitting = false;
  
        if (data.status === 200 || data.status === 201) {
          account.tgt = data.body.tgt;
          account.smsAktifMi = data.body.smsAktifMi;
          settings.WEB_URL = data.body.webUrl;
          if (this.rememberMe) {
            localStorage.setItem("rememberMe", JSON.stringify({
              username: account.username,
              password: account.password
            }));
          } else {
            localStorage.removeItem("rememberMe");
          }
  
          // Token ve diğer bilgileri saklama
          localStorage.setItem("ACCOUNT", JSON.stringify(account));
          localStorage.setItem("Acount_Active_Time", moment(new Date()).format('DD/MM/YYYY HH:mm:ss'));
          localStorage.setItem("authenticationToken", account.tgt);
  
    
          this.getOrganizations();
        } else {
          this.notificationService.showError('Kullanıcı adı ve Şifre girişi yapmalısınız', 'middle');
        }
      },
      (error:any) => {
        loading.dismiss();
        this.isSubmitting = false;
        if (error.error.guvenlikKodu !== undefined) {
         
        } else {
          this.notificationService.showError('Hbys Servis hatası..!', 'middle');
        }
        this.notificationService.showError('Kullanıcı adı veya şifrenizi kontrol ediniz', 'middle');
      });
  }

    async getOrganizations() {
    let loading = await this.loadingCtrl.create({
      message: 'Kurum Bilgileri Sorgulanıyor, Lütfen Bekleyiniz...'
    });
    loading.present();
    /**
     *  Kızılay için eklendi.
     */
    if(account.username.includes("@")) {
      let atIndex = account.username.indexOf("@"); // "@" işaretinin konumunu al
      account.username = account.username.slice(0, atIndex);
    }
    let dt = this.api.get("api/getOrganizationsByUsername", {});
    dt.subscribe((response: any) => {
      let data = response;
      loading.dismiss();
      if (data.status == 200 || data.status == 201) {
        if (!data.body.success) {
          this.c_utils.GetToast(JSON.stringify(data.body.message), 'middle', 3000, false);
        } else {
          let organizations = data.body.data;

          this.kurumlar_.splice(0, this.kurumlar_.length);
          organizations.forEach((element: any, index: any) => {
            this.kurumlar_.push({
              organizationId: parseInt(element.organizationId),
              organizationCode: element.organizationCode,
              organizationName: element.organizationName
            })
          });
          if (this.kurumlar_.length == 1) {
            this.kurumlar_[0].isActive = false;
            setTimeout(() => {
              localStorage.setItem("KURUM_LIST", JSON.stringify(this.kurumlar_));
            }, 60);
            settings.KURUM_KODU = this.kurumlar_[0].organizationCode.toString();
            this.myApp.getCreateSessionSW();
          } else {
            this.myApp.secKurum();
          }
        }
      } else {
        loading.dismiss();
        this.c_utils.GetToast(JSON.stringify(data), 'middle', 3000, false);
        //Pro.monitoring.exception(data);
      }
    },
      (error) => {
        loading.dismiss();
        console.log("getOrganizations error ------>", error.error);
        this.c_utils.GetToast("HBYS ile ilgili beklenmedik bir hata oluştu!", 'middle', 3000, false);
      });

  }
  

  nextSlide() {
    if (this.currentSlide < this.totalSlides - 1) {
      this.currentSlide++;
      this.updateSlidePosition();
    }
  }

  goToSlide(slideIndex: number) {
    if (slideIndex >= 0 && slideIndex < this.totalSlides) {
      this.currentSlide = slideIndex;
      this.updateSlidePosition();
    }
  }

  private updateSlidePosition() {
    const slideWidth = window.innerWidth || 0;
    this.translateX = -this.currentSlide * slideWidth;
    this.cdr.markForCheck();
  }

  selectProfession(profession: string) {
    this.selectedProfession = profession;
  }

  getWelcomeMessage(): string {
    const raw = (this.username?.trim() || this.fullName?.trim() || this.email?.trim() || '').trim();
    if (raw) {
      const display = raw.includes('@') ? raw.split('@')[0] : raw;
      return `Hoş geldiniz<br><strong>${display}</strong>`;
    }
    return 'Hoş geldiniz!';
  }

  continueToApp() {
    // Persist lightweight welcome identifiers for home greeting
    try {
      if (this.username?.trim()) {
        localStorage.setItem('welcomeUsername', this.username.trim());
      }
      if (this.email?.trim()) {
        localStorage.setItem('welcomeEmail', this.email.trim());
      }
    } catch {}

    if (this.fullName && this.selectedProfession) {
      localStorage.setItem('userProfile', JSON.stringify({
        fullName: this.fullName,
        profession: this.selectedProfession,
        hospital: this.selectedHospital
      }));
    }
    // stack'i sıfırla ve tabs sayfasına yönlendir
    this.nav.navigateRoot('/tabs');
  }
}
