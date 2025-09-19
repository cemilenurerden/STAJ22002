import { Component, OnInit } from '@angular/core';
import { NavController, ToastController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { LanguageService } from '../../../services/language.service';
import { PatientService } from '../../../services/patient.service';
import { Patient } from '../../../models/patient.model';
import { LoggingService } from '../../../services/logging.service';
import { 
  PATIENT_LIMITS, 
  PATIENT_MESSAGES, 
  VALIDATION_MESSAGES, 
  UI_CONSTANTS,
  STORAGE_KEYS 
} from '../../../constants/patient.constants';

@Component({
  selector: 'app-add-patient',
  templateUrl: './add-patient.page.html',
  styleUrls: ['./add-patient.page.scss'],
  standalone: false // Corrected to false
})
export class AddPatientPage implements OnInit {
  patient: Patient = {
    id: 0,
    firstName: '',
    lastName: '',
    age: 0,
    gender: '',
    weight: 0,
    height: 0,
    headCircumference: 0,
    createdAt: new Date()
  };

  isEditMode = false;
  editingPatientId = 0;
  
  // Error state'leri
  weightError = '';
  heightError = '';
  headCircumferenceError = '';

  constructor(
    private navCtrl: NavController,
    private toastController: ToastController,
    private route: ActivatedRoute,
    public languageService: LanguageService,
    private patientService: PatientService,
    private loggingService: LoggingService
  ) { }

  ngOnInit() {
    // URL parametrelerini kontrol et
    this.route.queryParams.subscribe((params: any) => {
      if (params['mode'] === 'edit') {
        this.isEditMode = true;
        this.loadPatientForEdit();
      }
    });
  }

  loadPatientForEdit() {
    try {
      this.loggingService.debug('Düzenleme için hasta yükleniyor...');
      const editingPatientData = localStorage.getItem(STORAGE_KEYS.EDITING_PATIENT);
      if (editingPatientData) {
        const editingPatient = JSON.parse(editingPatientData);
        this.patient = { ...editingPatient };
        this.editingPatientId = editingPatient.id;
        
        // Tarih alanını Date objesine çevir
        if (typeof this.patient.createdAt === 'string') {
          this.patient.createdAt = new Date(this.patient.createdAt);
        }
        
        this.loggingService.info('Düzenleme için hasta yüklendi:', editingPatient);
      }
    } catch (error) {
      this.loggingService.error('Düzenleme için hasta yüklenirken hata:', error);
      this.showToast(this.languageService.getText('errorOccurred'), 'danger');
    }
  }

  async savePatient() {
    // Form validasyonu
    if (!this.patient.firstName || !this.patient.lastName || !this.patient.age || !this.patient.gender) {
      this.showToast(PATIENT_MESSAGES.REQUIRED_FIELDS, 'warning');
      return;
    }

    if (this.patient.age <= PATIENT_LIMITS.MIN_AGE || this.patient.age > PATIENT_LIMITS.MAX_AGE) {
      this.showToast(PATIENT_MESSAGES.AGE_REQUIRED, 'warning');
      return;
    }

    // Ölçüm hatalarını kontrol et (sadece yeni hasta ekleme modunda)
    if (!this.isEditMode) {
      if (this.weightError || this.heightError || this.headCircumferenceError) {
        this.showToast(PATIENT_MESSAGES.MEASUREMENT_ERRORS, 'warning');
        return;
      }
    }


    try {
      this.loggingService.debug('Hasta kaydediliyor...', { patient: this.patient, isEditMode: this.isEditMode });
      
      if (this.isEditMode) {
        // Düzenleme modu - mevcut hastayı güncelle
        this.patientService.updatePatient(this.patient, this.editingPatientId);
        this.patientService.clearEditingPatient();
        
        await this.showToast(PATIENT_MESSAGES.UPDATED, 'success');
      } else {
        // Yeni hasta ekleme modu
        this.patientService.savePatient(this.patient);
        await this.showToast(PATIENT_MESSAGES.SAVED, 'success');
      }
      
      // Ana sayfaya geri dön
      setTimeout(() => {
        this.navCtrl.navigateBack('/home');
      }, UI_CONSTANTS.NAVIGATION_DELAY);

    } catch (error) {
      this.loggingService.error('Hasta kaydedilirken hata:', error);
      await this.showToast(PATIENT_MESSAGES.SAVE_ERROR, 'danger');
    }
  }



  async showToast(message: string, color: string = 'primary') {
    const toast = await this.toastController.create({
      message: message,
      duration: UI_CONSTANTS.TOAST_DURATION,
      color: color,
      position: 'top',
      buttons: [
        {
          text: 'OK',
          role: 'cancel'
        }
      ]
    });
    toast.present();
  }

  // BMI hesaplama (opsiyonel)
  calculateBMI(): number {
    if (this.patient.weight > 0 && this.patient.height > 0) {
      const heightInMeters = this.patient.height / 100; // height olmalı, weight değil
      return this.patient.weight / (heightInMeters * heightInMeters);
    }
    return 0;
  }

  // Input değerlerini kontrol eden fonksiyonlar
  onWeightInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    const value = parseFloat(target.value);
    if (isNaN(value)) {
      this.weightError = '';
      return;
    }
    
    if (value < PATIENT_LIMITS.MIN_WEIGHT) {
      this.weightError = VALIDATION_MESSAGES.WEIGHT_MIN;
    } else {
      this.weightError = '';
    }
  }

  onHeightInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    const value = parseInt(target.value);
    if (isNaN(value)) {
      this.heightError = '';
      return;
    }
    
    if (value < PATIENT_LIMITS.MIN_HEIGHT) {
      this.heightError = VALIDATION_MESSAGES.HEIGHT_MIN;
    } else {
      this.heightError = '';
    }
  }

  onHeadCircumferenceInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    const value = parseFloat(target.value);
    if (isNaN(value)) {
      this.headCircumferenceError = '';
      return;
    }
    
    if (value < PATIENT_LIMITS.MIN_HEAD_CIRCUMFERENCE) {
      this.headCircumferenceError = VALIDATION_MESSAGES.HEAD_MIN;
    } else if (value > PATIENT_LIMITS.MAX_HEAD_CIRCUMFERENCE) {
      this.headCircumferenceError = VALIDATION_MESSAGES.HEAD_MAX;
    } else {
      this.headCircumferenceError = '';
    }
  }

  goHome() {
    this.navCtrl.navigateForward('/home');
  }
}
