import { Injectable } from '@angular/core';
import { LoggingService } from './logging.service';
import { STORAGE_KEYS } from '../constants/patient.constants';
import { Patient } from '../models/patient.model';
import { SupabaseService } from './supabase.service';
import { MeasurementService } from './measurement.service';

@Injectable({ providedIn: 'root' })
export class PatientService {
  constructor(
    private loggingService: LoggingService,
    private supabase: SupabaseService,
    private measurementService: MeasurementService
  ) {}

  getPatients(): Patient[] {
    try {
      this.loggingService.debug('Hastalar localStorage\'dan yükleniyor...');
      const patientsData = localStorage.getItem(STORAGE_KEYS.PATIENTS);
      const patients = patientsData ? JSON.parse(patientsData) : [];
      this.loggingService.debug(`${patients.length} hasta yüklendi`);
      return patients;
    } catch (error) {
      this.loggingService.error('Hastalar yüklenirken hata:', error);
      return [];
    }
  }

  savePatient(patient: Patient): void {
    try {
      this.loggingService.debug('Yeni hasta kaydediliyor:', patient);
      const existingPatients = this.getPatients();
      const newId = existingPatients.length > 0 ? Math.max(...existingPatients.map(p => p.id)) + 1 : 1;
      
      const newPatient: Patient = {
        ...patient,
        id: newId,
        createdAt: new Date()
      };

      existingPatients.push(newPatient);
      localStorage.setItem(STORAGE_KEYS.PATIENTS, JSON.stringify(existingPatients));

      // Supabase'e senkronize et ve eşleme id'sini sakla (best-effort)
      this.supabase.createPatientFromLocal(newPatient)
        .then(sb => {
          localStorage.setItem(`sb_patient_${newPatient.id}`, sb.id);
          this.loggingService.info('Supabase hasta oluşturuldu', sb);
          // Mevcut ölçümler varsa Supabase'e de aktar
          try {
            const measurements = this.measurementService.getMeasurements(newPatient.id);
            for (const m of measurements) {
              this.supabase.upsertMeasurement(sb.id, {
                weight: m.weight,
                height: m.height,
                headCircumference: m.headCircumference,
                date: m.date
              }).catch(() => {});
            }
          } catch {}
        })
        .catch((err) => {
          this.loggingService.error('Supabase hasta oluşturma hatası:', err);
        });
      
      this.loggingService.info('Hasta başarıyla kaydedildi:', newPatient);
    } catch (error) {
      this.loggingService.error('Hasta kaydedilirken hata:', error);
      throw error;
    }
  }

  updatePatient(patient: Patient, editingPatientId: number): void {
    try {
      this.loggingService.debug('Hasta güncelleniyor:', { patient, editingPatientId });
      const existingPatients = this.getPatients();
      const patientIndex = existingPatients.findIndex(p => p.id === editingPatientId);
      
      if (patientIndex === -1) {
        throw new Error('Hasta bulunamadı');
      }

      // Mevcut ölçüm değerlerini koru
      const existingPatient = existingPatients[patientIndex];
      existingPatients[patientIndex] = {
        ...patient,
        id: editingPatientId,
        weight: existingPatient.weight,
        height: existingPatient.height,
        headCircumference: existingPatient.headCircumference,
        createdAt: existingPatient.createdAt
      };

      localStorage.setItem(STORAGE_KEYS.PATIENTS, JSON.stringify(existingPatients));
      this.loggingService.info('Hasta başarıyla güncellendi');
    } catch (error) {
      this.loggingService.error('Hasta güncellenirken hata:', error);
      throw error;
    }
  }

  getPatientById(id: number): Patient | null {
    try {
      const patients = this.getPatients();
      return patients.find(p => p.id === id) || null;
    } catch (error) {
      this.loggingService.error('Hasta ID ile bulunurken hata:', error);
      return null;
    }
  }

  async deletePatient(id: number): Promise<void> {
    try {
      this.loggingService.debug('Hasta siliniyor:', id);
      const patients = this.getPatients();
      const filteredPatients = patients.filter(p => p.id !== id);
      localStorage.setItem(STORAGE_KEYS.PATIENTS, JSON.stringify(filteredPatients));
      
      // Supabase'den de hasta sil (best-effort)
      const remoteId = localStorage.getItem(`sb_patient_${id}`);
      if (remoteId) {
        try {
          await this.supabase.deletePatient(remoteId);
          localStorage.removeItem(`sb_patient_${id}`);
          this.loggingService.info('Supabase hasta silindi:', remoteId);
        } catch (err) {
          this.loggingService.error('Supabase hasta silme hatası:', err);
        }
      }
      
      this.loggingService.info('Hasta başarıyla silindi');
    } catch (error) {
      this.loggingService.error('Hasta silinirken hata:', error);
      throw error;
    }
  }

  clearEditingPatient(): void {
    try {
      localStorage.removeItem(STORAGE_KEYS.EDITING_PATIENT);
      this.loggingService.debug('Düzenleme hasta verisi temizlendi');
    } catch (error) {
      this.loggingService.error('Düzenleme hasta verisi temizlenirken hata:', error);
    }
  }
}
