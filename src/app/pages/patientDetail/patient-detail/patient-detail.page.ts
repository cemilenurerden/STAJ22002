import { Component, OnInit, OnDestroy } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import {
  NavController,
  ToastController,
  AlertController,
  LoadingController,
} from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import { LanguageService } from '../../../services/language.service';
import { PatientService } from '../../../services/patient.service';
import { MeasurementService } from '../../../services/measurement.service';
import { LoggingService } from '../../../services/logging.service';
import { Patient } from '../../../models/patient.model';
import { Measurement } from '../../../models/measurement.model';
import { STORAGE_KEYS } from '../../../constants/patient.constants';
import { environment } from '../../../../environments/environment';
import * as moment from 'moment';
import { Api } from 'src/app/providers/api/api';
import { ServiceList } from 'src/app/providers/serviceManager/serviceList';
import { SecilenHasta } from '../..';
import { C_Utils } from 'src/app/providers/utils/utils';

@Component({
  selector: 'app-patient-detail',
  templateUrl: './patient-detail.page.html',
  styleUrls: ['./patient-detail.page.scss'],
  standalone: false,
})
export class PatientDetailPage implements OnInit, OnDestroy {
  patient: Patient | null = null;
  measurements: Measurement[] = [];
  showAddMeasurement = false;
  newMeasurement: Partial<Measurement> = {};

  // Form yardımcı alanları
  measurementDate: string | null = null;
  isActive = false;

  // AI değerlendirme durumu
  evaluationText = '';
  isEvaluating = false;
  evaluationError: string | null = null;

  // Giriş alanları (yeni ölçüm formu)
  boyCm: any = '';
  basCevreCm: any = '';
  kiloKg: any = '';
  yasAy: any = null; // ← yaş artık burada tutuluyor (ay)
  cinsiyet: any = '';
  persentilOlcumTarih: any = new Date().toISOString();
  persentilBoy: any = '';
  persentilKilo: any = '';
  persentilBasCevre: any = '';
  aktif: any = 1;
  selectedPersentil: any = '';
  edit: boolean = false;
  selectedBirim: any = null;

  // “yorumlanıyor...” animasyonu
  animatedDots = '';
  private dotsFrames: string[] = ['.', '..', '...'];
  private dotsIndex = 0;
  private dotsTimer: any = null;

  // swipe değişkenleri
  private touchStartX = 0;
  private touchEndX = 0;
  private currentSwipedRow: Measurement | null = null;
  private isMouseDown = false;
  private mouseStartX = 0;
  private mouseEndX = 0;

  selectedPatient: any = '';
  persentilList: any[] = [];

  constructor(
    private navCtrl: NavController,
    private toastController: ToastController,
    private alertController: AlertController,
    private route: ActivatedRoute,
    private languageService: LanguageService,
    private patientService: PatientService,
    private measurementService: MeasurementService,
    private loggingService: LoggingService,
    private http: HttpClient,
    private loadingCtrl: LoadingController,
    private api: Api,
    private serviceList: ServiceList,
    private c_Utils: C_Utils
  ) {
    this.route.queryParams.subscribe((params) => {
      if (params['patient'])
        this.selectedPatient = JSON.parse(params['patient']);
      
    });
    this.getPersentilForm();
  }

  /* ------------------- HBYS Persentil CRUD ------------------- */
  openActionSheet(item: any) {
    const buttons = [
      {
        text: 'Düzenle',
        // handler: () => this.saveOrUpdatePersentilForm(true, item),
        handler: () => {
          this.yasAy = item.yasAy;
          this.cinsiyet = item.cinsiyet;
          this.boyCm = item.boyCm;
          this.basCevreCm = item.basCevreCm;
          this.kiloKg = item.kiloKg;
          this.persentilBoy = item.persentilBoy;
          this.persentilKilo = item.persentilKilo;
          this.persentilBasCevre = item.persentilBasCevre;
          this.persentilOlcumTarih = item.persentilOlcumTarih;
          this.aktif = item.aktif;
          this.selectedPersentil = item;
          this.edit = true;
          this.showAddMeasurement = true;
          this.selectedPersentil = item;
        },
      },
      { text: 'Sil', handler: () => this.removePersentilForm(item) },
      // { text: 'Grafik Göster', handler: () => this.goToPercentilChart(item) },

    ];
    this.c_Utils.openActionSheet(buttons, '', '');
  }

  async getPersentilForm() {
    const loading = await this.loadingCtrl.create({
      message: 'Lütfen Bekleyiniz...',
    });
    await loading.present();

    const params = {
      vizitHareketId: SecilenHasta[0].vizitHareketId,
      persentilId: '',
      hastaId: '',
    };
    const dt = this.api.postMethod(
      this.serviceList.IC_GetPersentilForm.path,
      params
    );
    dt.subscribe(
      (response: any) => {
        loading.dismiss();
        if (response.success) {
          this.persentilList = response.data;
          // Yeni/ güncellenen ölçümler geldikten sonra listeyi ve AI değerlendirmesini yenile
          this.loadMeasurements();
        }
      },
      (error) => {
        loading.dismiss();
        console.log('getPersentilForm Error ---->', JSON.stringify(error));
        this.c_Utils.GetToast(
          'HBYS ile ilgili beklenmedik bir hata oluştu!',
          'middle',
          3000,
          false
        );
      }
    );
  }

  async saveOrUpdatePersentilForm(update?: any, item?: any) {
    this.edit = false;
    const loading = await this.loadingCtrl.create({
      message: 'Lütfen Bekleyiniz...',
    });
    await loading.present();
    let dataV: any = {};
    let params: any = {};
    if (update) {
      dataV = {
        olusturmaTarihi: moment(new Date()).format('DD/MM/YYYY HH:mm'),
        basCevreCm: Number(this.basCevreCm) || 0,
        persentilBoy: Number(this.persentilBoy) || 0,
        persentilOlcumTarih: this.persentilOlcumTarih
          ? moment(this.persentilOlcumTarih).format('DD/MM/YYYY HH:mm')
          : moment(new Date()).format('DD/MM/YYYY HH:mm'),
        persentilBasCevre: Number(this.persentilBasCevre) || 0,
        kiloKg: Number(this.kiloKg) || 0,
        persentilKilo: Number(this.persentilKilo) || 0,
        aktif: Number(this.aktif) || 0,
        boyCm: Number(this.boyCm) || 0,
        yasAy: Number(this.yasAy) || 0, // ← yaş (ay) buradan gider
        cinsiyet: this.cinsiyet || '',
        not: '',
        guncellemeTarihi: null,
      };

       params = {
        vizitHareketId: SecilenHasta[0].vizitHareketId,
        data: JSON.stringify(dataV),
        persentilId: item.persentilId,
  
      };
    } else {
      dataV = {
        olusturmaTarihi: moment(new Date()).format('DD/MM/YYYY HH:mm'),
        basCevreCm: Number(this.basCevreCm) || 0,
        persentilBoy: Number(this.persentilBoy) || 0,
        persentilOlcumTarih: this.persentilOlcumTarih
          ? moment(this.persentilOlcumTarih).format('DD/MM/YYYY HH:mm')
          : null,
        persentilBasCevre: Number(this.persentilBasCevre) || 0,
        kiloKg: Number(this.kiloKg) || 0,
        persentilKilo: Number(this.persentilKilo) || 0,
        aktif: Number(this.aktif) || 0,
        boyCm: Number(this.boyCm) || 0,
        yasAy: Number(this.yasAy) || 0, // ← yaş (ay) buradan gider
        cinsiyet: this.cinsiyet || '',
        not: '',
        guncellemeTarihi: null,
      };
       params = {
        vizitHareketId: SecilenHasta[0].vizitHareketId,
        data: JSON.stringify(dataV)

      };
    }

   

    const dt = this.api.postMethod(
      this.serviceList.IC_SaveOrUpdatePersentilForm.path,
      params
    );
    dt.subscribe(
      (response: any) => {
        loading.dismiss();
        if (response.success) {
          this.c_Utils.GetToast(
            'Kayıt işlemi başarılı.',
            'middle',
            3000,
            false
          );
          this.getPersentilForm();
          this.showAddMeasurement = false;
        } else {
          this.c_Utils.GetToast(
            JSON.stringify(response.message),
            'middle',
            3000,
            false
          );
        }
      },
      (error) => {
        loading.dismiss();
        console.log(
          'saveOrUpdatePersentilForm Error ---->',
          JSON.stringify(error)
        );
        this.c_Utils.GetToast(
          'HBYS ile ilgili beklenmedik bir hata oluştu!',
          'middle',
          3000,
          false
        );
      }
    );
  }

  async removePersentilForm(item: any) {
    const loading = await this.loadingCtrl.create({
      message: 'Lütfen Bekleyiniz...',
    });
    await loading.present();

    const params = { persentilId: item.persentilId };
    const dt = this.api.postMethod(
      this.serviceList.IC_RemovePersentilForm.path,
      params
    );
    dt.subscribe(
      (response: any) => {
        loading.dismiss();
        if (response.success) this.getPersentilForm();
        else
          this.c_Utils.GetToast(
            JSON.stringify(response.message),
            'middle',
            3000,
            false
          );
      },
      (error) => {
        loading.dismiss();
        console.log('removePersentilForm Error ---->', JSON.stringify(error));
        this.c_Utils.GetToast(
          'HBYS ile ilgili beklenmedik bir hata oluştu!',
          'middle',
          3000,
          false
        );
      }
    );
  }
  /* ----------------------------------------------------------- */

  onMeasureDateChange(event: any) {
    const value = event?.detail?.value;
    this.measurementDate = Array.isArray(value)
      ? (value[0] as string)
      : (value as string);
  }

  ngOnInit() {
    this.loadPatientData();
    this.startDotsAnimation();
  }
  ngOnDestroy() {
    this.stopDotsAnimation();
  }

  loadPatientData() {
    try {
      const viewingPatientData = localStorage.getItem(
        STORAGE_KEYS.VIEWING_PATIENT
      );
      if (!viewingPatientData) {
        this.showToast('Hasta bulunamadı', 'danger');
        this.navCtrl.navigateBack('/patient-list');
        return;
      }
      const rawData = JSON.parse(viewingPatientData);
      this.patient = this.isHospitalData(rawData)
        ? this.convertHospitalDataToPatient(rawData)
        : rawData;
      this.loadMeasurements();
    } catch (error) {
      this.loggingService.error('Hasta verileri yüklenirken hata:', error);
      this.showToast('Hasta verileri yüklenirken hata oluştu', 'danger');
    }
  }

  private isHospitalData(data: any): boolean {
    return !!(
      data &&
      (data.hastaId || data.vizitHareketId || data.birimTipi !== undefined)
    );
  }

  private convertHospitalDataToPatient(hospitalData: any): Patient {
    // yaş (ay) kaba hesap
    let age = 0;
    if (hospitalData.dogumTarihi) {
      const birthDate = new Date(
        hospitalData.dogumTarihi.split('/').reverse().join('-')
      );
      const diffDays = Math.ceil(
        Math.abs(Date.now() - birthDate.getTime()) / (1000 * 60 * 60 * 24)
      );
      age = Math.floor(diffDays / 30.44);
    }
    let gender = 'other';
    if (
      hospitalData.cinsiyet === 1 ||
      hospitalData.cinsiyetAciklama === 'Erkek'
    )
      gender = 'male';
    else if (
      hospitalData.cinsiyet === 2 ||
      hospitalData.cinsiyetAciklama === 'Kadın'
    )
      gender = 'female';

    const weight =
      hospitalData.kilo ||
      hospitalData.hastaKilosu ||
      hospitalData.agirlik ||
      hospitalData.weight ||
      0;
    const height =
      hospitalData.boy ||
      hospitalData.hastaBoyu ||
      hospitalData.uzunluk ||
      hospitalData.height ||
      0;

    let firstName = 'Bilinmeyen',
      lastName = 'Bilinmeyen';
    if (hospitalData.hastaAdiSoyadi) {
      const parts = hospitalData.hastaAdiSoyadi.trim().split(' ');
      firstName = parts[0] || 'Bilinmeyen';
      lastName = parts.slice(1).join(' ') || 'Bilinmeyen';
    } else {
      firstName = hospitalData.hastaAdi || 'Bilinmeyen';
      lastName = hospitalData.hastaSoyadi || 'Bilinmeyen';
    }

    const patient: Patient = {
      id: hospitalData.hastaId || hospitalData.vizitHareketId || Date.now(),
      firstName,
      lastName,
      age,
      gender,
      weight,
      height,
      headCircumference: 0,
      createdAt: new Date(),
    };

    if (weight > 0 || height > 0) this.patientService.savePatient(patient);
    return patient;
  }

  loadMeasurements() {
    if (!this.patient) return;
    try {
      if (this.persentilList?.length) {
        const mapped: Measurement[] = this.persentilList.map(
          (p: any, i: number) => {
            const rawDate: string | null =
              p.persentilOlcumTarih || p.olusturmaTarihi || null;
            const date = rawDate
              ? new Date(rawDate.split('/').reverse().join('-'))
              : new Date();
            return {
              id: p.persentilId ?? i + 1,
              patientId: this.patient!.id,
              date,
              weight: p.kiloKg ?? 0,
              height: p.boyCm ?? 0,
              headCircumference: p.persentilBasCevre ?? p.basCevreCm ?? 0,
              age: p.yasAy ?? this.patient!.age ?? 0,
              weightPercentile: p.persentilKilo ?? undefined,
              heightPercentile: p.persentilBoy ?? undefined,
              headCircumferencePercentile: p.persentilBasCevre ?? undefined,
            } as Measurement;
          }
        );
        this.measurements =
          this.measurementService.sortMeasurementsByDate(mapped);
        this.addPercentilesToMeasurements();
        this.fetchEvaluation();
        return;
      }

      let measurements = this.measurementService.getMeasurements(
        this.patient.id
      );
      if (measurements.length === 0) {
        const firstMeasurement = this.measurementService.createFirstMeasurement(
          this.patient
        );
        measurements = [firstMeasurement];
        this.measurementService.saveMeasurements(this.patient.id, measurements);
      }
      this.measurements =
        this.measurementService.sortMeasurementsByDate(measurements);
      this.addPercentilesToMeasurements();
      this.fetchEvaluation();
    } catch (error) {
      this.loggingService.error('Ölçüm verileri yüklenirken hata:', error);
      this.measurements = [];
    }
  }

  fetchEvaluation() {
    if (!this.patient || !environment.aiEnabled) {
      this.isEvaluating = false;
      this.evaluationText = environment.aiEnabled
        ? ''
        : 'AI devre dışı (ayar kapalı).';
      return;
    }
    const data = this.buildLocalEvaluationData();
    this.runEvaluation(JSON.stringify(data));
  }

  private normalizeGenderCode(src: string): 'male' | 'female' | 'other' {
    const s = (src || '').toLowerCase();
    if (s.startsWith('e') || s.startsWith('m')) return 'male';
    if (s.startsWith('k') || s.startsWith('f')) return 'female';
    return 'other';
  }

  private buildLocalEvaluationData() {
    if (!this.patient) return null;
    if (!this.measurements?.length) {
      const basicMeasurement = {
        date: new Date().toISOString(),
        weight_kg: this.patient.weight || 0,
        height_cm: this.patient.height || 0,
        head_circumference_cm: this.patient.headCircumference || 0,
        weight_percentile:
          this.patient.weight > 0
            ? this.calculateWeightPercentile(
                this.patient.weight,
                this.patient.age,
                this.patient.gender
              )
            : 50,
        height_percentile:
          this.patient.height > 0
            ? this.calculateHeightPercentile(
                this.patient.height,
                this.patient.age,
                this.patient.gender
              )
            : 50,
        head_percentile: 50,
        general_percentile: 50,
      };
      return {
        task: 'percentile_evaluation',
        patient_name: `${this.patient?.firstName || ''} ${
          this.patient?.lastName || ''
        }`.trim(),
        units: 'metric',
        age_months: this.patient.age,
        sex: this.normalizeGenderCode(this.patient?.gender || ''),
        measurement_count: 0,
        measurements: [basicMeasurement],
      } as const;
    }

    const measurementsToSend =
      this.measurements.length <= 10
        ? this.measurements
        : this.measurements.slice(0, 10);
    const measurementData = measurementsToSend.map((m) => {
      const weight = m.weight || 0,
        height = m.height || 0,
        head = m.headCircumference || 0,
        ageMonths = this.patient!.age;
      const weightPercentile = this.calculateWeightPercentile(
        weight,
        ageMonths,
        this.patient!.gender
      );
      const heightPercentile = this.calculateHeightPercentile(
        height,
        ageMonths,
        this.patient!.gender
      );
      const headPercentile =
        head > 0
          ? this.calculateHeadPercentile(head, ageMonths, this.patient!.gender)
          : 50;
      const generalPercentile = this.calculateGeneralPercentile(
        weight,
        height,
        head,
        ageMonths,
        this.patient!.gender
      );
      return {
        date: m.date,
        weight_kg: weight,
        height_cm: height,
        head_circumference_cm: head,
        weight_percentile: weightPercentile,
        height_percentile: heightPercentile,
        head_percentile: headPercentile,
        general_percentile: generalPercentile,
      };
    });

    return {
      task: 'percentile_evaluation',
      patient_name: `${this.patient?.firstName || ''} ${
        this.patient?.lastName || ''
      }`.trim(),
      units: 'metric',
      age_months: this.patient.age,
      sex: this.normalizeGenderCode(this.patient?.gender || ''),
      measurement_count: this.measurements.length,
      measurements: measurementData,
    } as const;
  }

  private async runEvaluation(prompt: string) {
    if (!environment.aiEnabled) return;
    this.isEvaluating = true;
    this.evaluationError = null;
    this.evaluationText = '';
    try {
      const url = environment.n8nWebhookUrl;
      const params = new HttpParams()
        .set('chatInput', prompt)
        .set('_ts', Date.now().toString());
      const res: any = await this.http.get(url, { params }).toPromise();
      const text = this.extractText(res);
      const cleaned = this.stripThinkTags(text);
      this.evaluationText =
        cleaned ||
        (typeof res === 'string' ? res : JSON.stringify(res)) ||
        'Değerlendirme oluşturulamadı.';
    } catch (err) {
      this.evaluationError = 'AI servisiyle bağlantı kurulamadı.';
      this.loggingService.error('AI değerlendirme hatası:', err);
    } finally {
      this.isEvaluating = false;
    }
  }

  private extractText(response: any): string {
    if (response == null) return '';
    if (typeof response === 'string') return response;
    if (Array.isArray(response)) {
      for (const it of response) {
        const t = this.extractText(it);
        if (t) return t;
      }
      return '';
    }
    if (typeof response === 'object') {
      const data = (response as any).data ?? response;
      for (const k of ['output', 'message', 'response', 'text', 'content']) {
        if (data[k] && typeof data[k] === 'string') return data[k];
      }
      return '';
    }
    return String(response);
  }
  private stripThinkTags(text: string): string {
    return (text || '').replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
  }

  private calculateGeneralPercentile(
    weight: number,
    height: number,
    head: number,
    age: number,
    gender: string
  ): number {
    const w = this.calculateWeightPercentile(weight, age, gender);
    const h = this.calculateHeightPercentile(height, age, gender);
    const hd = head > 0 ? this.calculateHeadPercentile(head, age, gender) : 50;
    return Math.max(1, Math.min(99, Math.round(w * 0.4 + h * 0.4 + hd * 0.2)));
  }
  private calculateWeightPercentile(
    weight: number,
    age: number,
    gender: string
  ): number {
    const isMale =
      gender.toLowerCase().startsWith('e') ||
      gender.toLowerCase().startsWith('m');
    let expected = 0;
    if (age <= 6) expected = 3.5 + age * 0.6;
    else if (age <= 12) expected = 7.0 + (age - 6) * 0.4;
    else if (age <= 24) expected = 9.4 + (age - 12) * 0.3;
    else expected = 12.4 + (age - 24) * 0.25;
    if (!isMale) expected *= 0.95;
    const ratio = weight / expected;
    if (ratio < 0.8) return Math.max(1, Math.round(ratio * 25));
    if (ratio < 1.2) return Math.round(25 + (ratio - 0.8) * 125);
    return Math.min(99, Math.round(75 + (ratio - 1.2) * 60));
  }
  private calculateHeightPercentile(
    height: number,
    age: number,
    gender: string
  ): number {
    const isMale =
      gender.toLowerCase().startsWith('e') ||
      gender.toLowerCase().startsWith('m');
    let expected = 0;
    if (age <= 6) expected = 50 + age * 2.5;
    else if (age <= 12) expected = 65 + (age - 6) * 1.8;
    else if (age <= 24) expected = 76.6 + (age - 12) * 1.2;
    else expected = 89.8 + (age - 24) * 1.0;
    if (!isMale) expected *= 0.98;
    const ratio = height / expected;
    if (ratio < 0.9) return Math.max(1, Math.round(ratio * 22));
    if (ratio < 1.1) return Math.round(22 + (ratio - 0.9) * 140);
    return Math.min(99, Math.round(50 + (ratio - 1.1) * 98));
  }
  private calculateHeadPercentile(
    head: number,
    age: number,
    gender: string
  ): number {
    const isMale =
      gender.toLowerCase().startsWith('e') ||
      gender.toLowerCase().startsWith('m');
    let expected = 0;
    if (age <= 6) expected = 35 + age * 1.0;
    else if (age <= 12) expected = 41 + (age - 6) * 0.5;
    else if (age <= 24) expected = 44 + (age - 12) * 0.3;
    else expected = 47.6 + (age - 24) * 0.2;
    if (!isMale) expected *= 0.98;
    const ratio = head / expected;
    if (ratio < 0.9) return Math.max(1, Math.round(ratio * 22));
    if (ratio < 1.1) return Math.round(22 + (ratio - 0.9) * 140);
    return Math.min(99, Math.round(50 + (ratio - 1.1) * 98));
  }

  formatValue(value: number | null | undefined, unit: string = ''): string {
    if (value === null || value === undefined || value === 0) return 'Yok';
    return `${value}${unit}`;
  }
  getPercentileColor(p: number | null | undefined): string {
    if (!p) return '#495057';
    if (p < 10) return '#dc3545';
    if (p < 25) return '#fd7e14';
    if (p > 90) return '#6f42c1';
    if (p > 75) return '#17a2b8';
    return '#28a745';
  }
  formatPercentile(p: number | null | undefined): string {
    return p ? `${p}%` : '-';
  }

  private addPercentilesToMeasurements() {
    if (!this.patient) return;
    const measurements = this.measurementService.getMeasurements(
      this.patient.id
    );
    this.measurements =
      this.measurementService.sortMeasurementsByDate(measurements);
    this.measurements.forEach((m) => {
      m.generalPercentile = this.calculateGeneralPercentile(
        m.weight,
        m.height,
        m.headCircumference,
        m.age,
        this.patient!.gender
      );
      m.weightPercentile = this.calculateWeightPercentile(
        m.weight,
        m.age,
        this.patient!.gender
      );
      m.heightPercentile = this.calculateHeightPercentile(
        m.height,
        m.age,
        this.patient!.gender
      );
      if (m.headCircumference > 0) {
        m.headCircumferencePercentile = this.calculateHeadPercentile(
          m.headCircumference,
          m.age,
          this.patient!.gender
        );
      }
    });
    this.saveMeasurements();
  }

  saveMeasurements() {
    if (!this.patient) return;
    this.measurementService.saveMeasurements(
      this.patient.id,
      this.measurements
    );
  }

  /* Yeni ölçüm formunu aç/kapat — yaş varsayılanı BOŞ */
  toggleAddMeasurement() {
    this.showAddMeasurement = !this.showAddMeasurement;
    if (this.showAddMeasurement) {
      this.newMeasurement = {
        weight: 0,
        height: 0,
        headCircumference: 0,
        age: null as any,
      };
      this.yasAy = null; // ← 413 yerine boş gelir
      this.kiloKg = '';
      this.boyCm = '';
      this.basCevreCm = '';
      this.persentilKilo = '';
      this.persentilBoy = '';
      this.persentilBasCevre = '';
      this.aktif = 1;
    }
  }

  Close() {
    /* no-op */
  }

  async deleteMeasurement(measurement: Measurement) {
    try {
      const alert = await this.alertController.create({
        header: 'Ölçümü Sil',
        message: `${this.formatDate(
          measurement.date
        )} tarihli ölçümü silmek istediğinizden emin misiniz?`,
        buttons: [
          { text: 'İptal', role: 'cancel' },
          {
            text: 'Sil',
            role: 'destructive',
            handler: async () => {
              try {
                await this.measurementService.deleteMeasurement(
                  this.patient!.id,
                  measurement.id
                );
                this.measurements = this.measurements.filter(
                  (m) => m.id !== measurement.id
                );
                this.showToast('Ölçüm başarıyla silindi', 'success');
                this.fetchEvaluation();
              } catch (error) {
                this.loggingService.error('Ölçüm silme hatası:', error);
                this.showToast('Ölçüm silinirken hata oluştu', 'danger');
              }
            },
          },
        ],
      });
      await alert.present();
    } catch (error) {
      this.loggingService.error('Silme onayı hatası:', error);
    }
  }

  goBack() {
    this.navCtrl.navigateBack('/patient-list');
  }

  goToPercentilChart(measurement: Measurement) {
    debugger;
    this.navCtrl.navigateForward('/percentil-chart', {
      queryParams: {
        patientInfo: JSON.stringify(this.selectedPatient),//`${this.patient?.firstName || ''} ${this.patient?.lastName || ''}`, 
        persentilList: JSON.stringify(this.persentilList),
      },
      state: { measurement, patient: this.patient },
    });
  }

  editPatient() {
    if (!this.patient) return;
    try {
      localStorage.setItem(
        STORAGE_KEYS.EDITING_PATIENT,
        JSON.stringify(this.patient)
      );
      this.navCtrl.navigateForward('/add-patient?mode=edit');
    } catch (error) {
      this.loggingService.error('Hasta düzenleme moduna geçerken hata:', error);
      this.showToast('Hasta düzenleme moduna geçerken hata oluştu', 'danger');
    }
  }

  getGenderText(gender: string): string {
    if (gender === 'male' || gender === 'erkek') return 'Erkek';
    if (gender === 'female' || gender === 'kız' || gender === 'kadin')
      return 'Kız';
    return 'Diğer';
  }

  getProfileImage(gender: string): string {
    const g = (gender || '').toLowerCase();
    if (g === 'male' || g === 'erkek') return 'assets/icon/erkek bebek.png';
    if (['female', 'kız', 'kadin', 'kadın'].includes(g))
      return 'assets/icon/kız bebek.png';
    return 'assets/icon/robot.png';
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('tr-TR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }

  async showToast(message: string, color: string = 'primary') {
    const toast = await this.toastController.create({
      message,
      duration: 2000,
      color,
      position: 'top',
    });
    toast.present();
  }

  private getPatientsFromStorage(): Patient[] {
    try {
      return this.patientService.getPatients();
    } catch {
      return [];
    }
  }

  private updatePatientAge() {
    if (!this.patient) return;
    try {
      this.patientService.updatePatient(this.patient, this.patient.id);
    } catch (e) {
      this.loggingService.error('Hasta yaşı güncellenirken hata:', e);
    }
  }

  private startDotsAnimation() {
    if (this.dotsTimer) return;
    this.animatedDots = this.dotsFrames[this.dotsIndex];
    this.dotsTimer = setInterval(() => {
      this.dotsIndex = (this.dotsIndex + 1) % this.dotsFrames.length;
      this.animatedDots = this.dotsFrames[this.dotsIndex];
    }, 500);
  }
  private stopDotsAnimation() {
    if (this.dotsTimer) {
      clearInterval(this.dotsTimer);
      this.dotsTimer = null;
    }
  }

  onTouchStart(event: TouchEvent, m: Measurement) {
    if (event.touches?.length) {
      this.touchStartX = event.touches[0].screenX;
      this.currentSwipedRow = m;
    }
  }
  onTouchMove(event: TouchEvent, _m: Measurement) {
    if (event.touches?.length) this.touchEndX = event.touches[0].screenX;
  }
  onTouchEnd(event: TouchEvent, _m: Measurement) {
    if (event.changedTouches?.length) {
      this.touchEndX = event.changedTouches[0].screenX;
      this.checkSwipe();
    }
  }
  onMouseDown(event: MouseEvent, m: Measurement) {
    this.isMouseDown = true;
    this.mouseStartX = event.screenX;
    this.currentSwipedRow = m;
  }
  onMouseUp(event: MouseEvent, _m: Measurement) {
    if (this.isMouseDown) {
      this.mouseEndX = event.screenX;
      this.checkMouseSwipe();
      this.isMouseDown = false;
    }
  }
  onMouseLeave(_e: MouseEvent, _m: Measurement) {
    if (this.isMouseDown) {
      this.isMouseDown = false;
      this.currentSwipedRow = null;
    }
  }

  private checkMouseSwipe() {
    const t = 30,
      row = this.currentSwipedRow;
    if (row && this.mouseStartX && this.mouseEndX) {
      const d = this.mouseEndX - this.mouseStartX;
      if (Math.abs(d) > t && d > 0) this.showSwipeActions(row, 'both');
    }
    this.mouseStartX = 0;
    this.mouseEndX = 0;
    this.currentSwipedRow = null;
  }

  private checkSwipe() {
    try {
      const t = 30,
        row = this.currentSwipedRow;
      if (row && this.touchStartX && this.touchEndX) {
        const d = this.touchEndX - this.touchStartX;
        if (Math.abs(d) > t && d > 0) this.showSwipeActions(row, 'both');
      }
    } finally {
      this.currentSwipedRow = null;
      this.touchStartX = 0;
      this.touchEndX = 0;
    }
  }

  private showSwipeActions(
    m: Measurement,
    _action: 'edit' | 'delete' | 'both'
  ) {
    this.measurements.forEach((x) => (x.isSwiped = false));
    m.isSwiped = true;
    setTimeout(() => {
      if (m.isSwiped) m.isSwiped = false;
    }, 5000);
  }

  resetSwipeActions() {
    this.measurements.forEach((m) => (m.isSwiped = false));
  }

  editMeasurement(_m: Measurement) {
    this.showToast('Ölçüm düzenleme özelliği yakında eklenecek', 'warning');
  }

  viewCharts() {
    if (!this.patient) return;
    try {
      localStorage.setItem(
        `patient_${this.patient.id}`,
        JSON.stringify(this.patient)
      );
      localStorage.setItem(
        `measurements_${this.patient.id}`,
        JSON.stringify(this.measurements)
      );
      this.navCtrl.navigateForward('/percentil-chart', {
        queryParams: {
          patientId: this.patient.id,
          patientName: `${this.patient.firstName || ''} ${
            this.patient.lastName || ''
          }`,
          fromPage: 'patient-detail',
        },
      });
    } catch (e) {
      this.loggingService.error('Grafik sayfasına yönlendirme hatası:', e);
      this.showToast('Grafik sayfasına yönlendirilemedi', 'danger');
    }
  }
}
