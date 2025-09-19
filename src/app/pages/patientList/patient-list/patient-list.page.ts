import { Component, OnInit } from '@angular/core';
import {
  NavController,
  ToastController,
  AlertController,
  LoadingController,
} from '@ionic/angular';
import { LanguageService } from '../../../services/language.service';
import { PatientService } from '../../../services/patient.service';
import { LoggingService } from '../../../services/logging.service';
import { Patient } from '../../../models/patient.model';
import { STORAGE_KEYS } from '../../../constants/patient.constants';
import { SecilenHasta, settings } from '../..';
import { C_Utils } from 'src/app/providers/utils/utils';
import { ServiceList } from 'src/app/providers/serviceManager/serviceList';
import { Api } from 'src/app/providers/api/api';

@Component({
  selector: 'app-patient-list',
  templateUrl: './patient-list.page.html',
  styleUrls: ['./patient-list.page.scss'],
  standalone: false,
})
export class PatientListPage implements OnInit {
  patients: Patient[] = [];
  filteredPatients: Patient[] = [];
  searchTerm: string = '';
  patientList: any[] = [];
  originalPatientList: any[] = [];
  segmentVal: string = 'servis';

  servisList: any[] = [];
  poliklinikList: any[] = [];

  // seçilen id'ler (tekil)
  selectedBirim: any = null;               // poliklinik için
  selectedServisBirim: any = null;
  selectedPoliklinikBirim: any = null;

  // popover içi filtre listeleri
  servisSearch = '';
  poliklinikSearch = '';
  filteredServisList: any[] = [];
  filteredPoliklinikList: any[] = [];

  poliklinikStartDate: string = '';
  poliklinikEndDate: string = '';
  persentilList: any[] = [];

  constructor(
    private navCtrl: NavController,
    private toastController: ToastController,
    private alertController: AlertController,
    public languageService: LanguageService,
    private patientService: PatientService,
    private loggingService: LoggingService,
    public navController: NavController,
    public c_Utils: C_Utils,
    public serviceList: ServiceList,
    public loadingCtrl: LoadingController,
    public api: Api
  ) {
    if (settings.KURUM_KODU) this.getPoliklinikGridData();
    this.loadBirimlerByBirimTipi();
  }

  ngOnInit() { this.loadPatients(); }
  ionViewWillEnter() { this.loadPatients(); }

  onSegmentChange(_: any) { this.loadBirimlerByBirimTipi(); }

  /* ---------- Etiket hesaplayan yardımcılar (template'de çağrılır) ---------- */
  getPoliklinikSelectedLabel(): string {
    const hit = this.poliklinikList?.find((x: any) => x?.birimId === this.selectedPoliklinikBirim);
    return (hit?.adi) || 'Seçiniz';
  }

  getServisSelectedLabel(): string {
    const hit = this.servisList?.find((x: any) => x?.birimId === this.selectedServisBirim);
    return (hit?.birimAdi || hit?.adi || hit?.ad || hit?.skrsKlinikKodu) || 'Seçiniz';
  }
  /* ------------------------------------------------------------------------ */

  /* -------------------------- Popover arama/seleksiyon -------------------- */
  onServisSearch(ev: any) {
    const q = (ev?.detail?.value || '').toLowerCase().trim();
    this.servisSearch = q;
    this.filteredServisList = !q
      ? [...this.servisList]
      : this.servisList.filter((s: any) =>
          (s.birimAdi || s.adi || s.ad || s.skrsKlinikKodu || '').toString().toLowerCase().includes(q)
        );
  }

  onPoliklinikSearch(ev: any) {
    const q = (ev?.detail?.value || '').toLowerCase().trim();
    this.poliklinikSearch = q;
    this.filteredPoliklinikList = !q
      ? [...this.poliklinikList]
      : this.poliklinikList.filter((b: any) =>
          (b.adi || b.birimAdi || b.ad || '').toString().toLowerCase().includes(q)
        );
  }

  resetServisSearch() { this.servisSearch = ''; this.filteredServisList = [...this.servisList]; }
  resetPoliklinikSearch() { this.poliklinikSearch = ''; this.filteredPoliklinikList = [...this.poliklinikList]; }

  onServisSelect(birimId: any, ev: any) {
    this.selectedServisBirim = birimId;
    (ev.target as HTMLElement).closest('ion-popover')?.dismiss();
    if (settings.KURUM_KODU) this.getPoliklinikGridData();
  }

  onPoliklinikSelect(birimId: any, ev: any) {
    this.selectedPoliklinikBirim = birimId;
    this.selectedBirim = birimId; // poliklinik isteklerinde bu kullanılıyor
    (ev.target as HTMLElement).closest('ion-popover')?.dismiss();
    if (settings.KURUM_KODU) this.getPoliklinikGridData();
  }
  /* ------------------------------------------------------------------------ */

  // (Geriye dönük) başka yer çağırıyorsa bozulmasın diye bırakıldı
  onBirimChange(event: any) {
    if (this.segmentVal === 'servis') {
      this.selectedServisBirim = event.detail?.value;
      if (settings.KURUM_KODU) this.getPoliklinikGridData();
    } else {
      this.selectedBirim = event.detail?.value;
      this.selectedPoliklinikBirim = event.detail?.value;
      if (settings.KURUM_KODU) this.getPoliklinikGridData();
    }
  }

  loadPatients() {
    try {
      this.patients = this.patientService.getPatients().map((p: any) => ({
        ...p, createdAt: new Date(p.createdAt)
      }));
      this.filteredPatients = [...this.patients];
      this.loggingService.debug(`${this.patients.length} hasta yüklendi`);
    } catch (error) {
      this.loggingService.error('Hastalar yüklenirken hata:', error);
      this.patients = [];
      this.filteredPatients = [];
    }
  }

  filterPatients() {
    if (!this.searchTerm.trim()) { this.filteredPatients = [...this.patients]; return; }
    const q = this.searchTerm.toLowerCase();
    this.filteredPatients = this.patients.filter(p =>
      p.firstName.toLowerCase().includes(q) ||
      p.lastName.toLowerCase().includes(q) ||
      p.age.toString().includes(q)
    );
  }

  filterPatientList() {
    if (!this.searchTerm.trim()) { this.getPoliklinikGridData(); return; }
    const q = this.searchTerm.toLowerCase();
    this.patientList = this.patientList.filter(p =>
      (p.hastaAdiSoyadi || '').toLowerCase().includes(q) ||
      (p.dogumTarihiBeyanDsc || '').toLowerCase().includes(q) ||
      (p.cinsiyetAciklama || '').toLowerCase().includes(q)
    );
  }

  getProfileImage(gender: string): string {
    if (!gender) return 'assets/icon/robot.png';
    const g = gender.toLowerCase();
    if (g === 'male' || g === 'erkek' || g === 'e') return 'assets/icon/erkek bebek.png';
    if (['female','kız','kadin','kadın','k'].includes(g)) return 'assets/icon/kız bebek.png';
    return 'assets/icon/robot.png';
  }

  async getPoliklinikGridData() {
    const loading = await this.loadingCtrl.create({ message: 'Lütfen Bekleyin' });
    loading.present();

    this.patientList = [];

    let params: any = {};
    if (this.segmentVal === 'servis') {
      params = {
        start: 0, limit: 500, birimId: this.selectedServisBirim, birimTipi: 'S',
        taburcuDurumu: 2, taburcuBasTar: '', taburcuBitTar: '', cikisOnayDurumu: 2,
        module: 'Servis', yatakServis: false, doktorId: '', personelIds: '', cokluArama: ''
      };
    } else {
      params = {
        start: 0, limit: 5000, birimId: this.selectedBirim, birimTipi: 'P',
        girisTarihi: '25/04/2022', cikisTarihi: '25/05/2022', cikisOnayDurumu: 1,
        module: 'Poliklinik', doktorId: '', personelIds: '', cokluArama: '',
        vizBasDtTime: '25/04/2022', vizBitDtTime: '25/05/2022',
      };
    }

    const dt = this.api.get2(this.serviceList.IC_GetPoliklinikGridData.path, params);
    dt.subscribe((response: any) => {
      if ((response.status === 200 || response.status === 201) && response.body != null) {
        if (response.body.success) {
          response.body.data.forEach((e: any) => this.patientList.push(e));
        } else {
          this.c_Utils.GetToast('Servis Hatası', 'middle', 3000, false);
          console.log('getPoliklinikGridData ERROR------->', JSON.stringify(response));
        }
        loading.dismiss();
      }
    });
  }

 

  async loadBirimlerByBirimTipi() {
    this.poliklinikList = [];
    this.servisList = [];
    let params: any = {};

    if (this.segmentVal === 'poliklinik') {
      params = { birimTipi: 'P', kullaniciVeBirimBazli: true, brans: 1500 };
    } else {
      params = { birimTipi: 'S', kullaniciVeBirimBazli: true };
    }

    const dt = this.api.get2(this.serviceList.IC_LoadBirimlerByBirimTipi.path, params);
    dt.subscribe(
      (response: any) => {
        if ((response.status === 200 || response.status === 201) && response.body != null) {
          if (response.body.success) {
            response.body.data.forEach((el: any) => {
              if (this.segmentVal === 'poliklinik' &&
                  (el.skrsKlinikKodu == '132' || el.skrsKlinikKodu == '118' ||
                   el.skrsKlinikKodu == '16'  || el.skrsKlinikKodu == '197032' ||
                   el.skrsKlinikKodu == '197031')) {
                this.poliklinikList.push(el);
              } else if (this.segmentVal === 'servis') {
                if (this.segmentVal === 'servis' &&
                  (el.skrsKlinikKodu == '116' || el.skrsKlinikKodu == '132' ||
                   el.skrsKlinikKodu == '101'  || el.skrsKlinikKodu == '112'))
                this.servisList.push(el);
              }
            });

            this.filteredPoliklinikList = [...this.poliklinikList];
            this.filteredServisList = [...this.servisList];
          } else {
            this.c_Utils.GetToast('Servis Hatası', 'middle', 3000, false);
            console.log('loadBirimlerByBirimTipi ERROR------->', JSON.stringify(response));
          }
        }
      },
      (error: any) => console.error('Birimler yüklenirken hata:', error)
    );
  }

  async refreshPatients() {
    this.loadPatients();
    await this.showToast(
      this.languageService.getText('patientList') + ' ' + this.languageService.getText('changesSaved'),
      'success'
    );
  }

  viewPatient(patient: any) {
    SecilenHasta[0] = patient;
   
    try {
      let patientData = patient;
      if (patient.hastaAdiSoyadi) {
        patientData = {
          id: patient.id || patient.hastaId,
          firstName: patient.hastaAdiSoyadi?.split(' ')[0] || '',
          lastName: patient.hastaAdiSoyadi?.split(' ').slice(1).join(' ') || '',
          age: patient.dogumTarihiBeyanDsc || '',
          gender: patient.cinsiyetAciklama || '',
          createdAt: new Date(),
          ...patient,
        };
      }
      localStorage.setItem(STORAGE_KEYS.VIEWING_PATIENT, JSON.stringify(patientData));
      this.navCtrl.navigateForward(['/patient-detail'], {
        queryParams: { patient: JSON.stringify(patientData), persentilList: JSON.stringify(this.persentilList) },
      });
    } catch (error) {
      this.loggingService.error('Hasta detay sayfasına yönlendirirken hata:', error);
      this.showToast('Hasta detay sayfasına yönlendirirken hata oluştu', 'danger');
    }
  }

  goToAddPatient() { this.navCtrl.navigateForward('/add-patient'); }
  goHome() { this.navCtrl.navigateRoot('/home'); }

  async showToast(message: string, color: string = 'primary') {
    const toast = await this.toastController.create({ message, duration: 2000, color, position: 'top' });
    toast.present();
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('tr-TR', { year: 'numeric', month: 'long', day: 'numeric' });
  }

  formatDateForAPI(date: Date): string {
    const d = date.getDate().toString().padStart(2, '0');
    const m = (date.getMonth() + 1).toString().padStart(2, '0');
    const y = date.getFullYear();
    return `${d}/${m}/${y}`;
  }

  setPoliklinikStart(value: string) { this.poliklinikStartDate = value || ''; }
  setPoliklinikEnd(value: string) { this.poliklinikEndDate = value || ''; }
}
