import { Injectable } from '@angular/core';
import { LoggingService } from './logging.service';
import { Measurement } from '../models/measurement.model';
import { Patient } from '../models/patient.model';
import { SupabaseService } from './supabase.service';

@Injectable({ providedIn: 'root' })
export class MeasurementService {
  constructor(private loggingService: LoggingService, private supabase: SupabaseService) {}

  getMeasurements(patientId: number): Measurement[] {
    try {
      this.loggingService.debug(`Hasta ${patientId} için ölçümler yükleniyor...`);
      const measurementsData = localStorage.getItem(`measurements_${patientId}`);
      
      if (measurementsData) {
        const measurements = JSON.parse(measurementsData).map((m: any) => ({
          ...m,
          date: new Date(m.date)
        }));
        this.loggingService.debug(`${measurements.length} ölçüm yüklendi`);
        return measurements;
      }
      
      this.loggingService.debug('Ölçüm bulunamadı, boş array döndürülüyor');
      return [];
    } catch (error) {
      this.loggingService.error('Ölçümler yüklenirken hata:', error);
      return [];
    }
  }

  saveMeasurements(patientId: number, measurements: Measurement[]): void {
    try {
      this.loggingService.debug(`Hasta ${patientId} için ${measurements.length} ölçüm kaydediliyor...`);
      localStorage.setItem(`measurements_${patientId}`, JSON.stringify(measurements));
      this.loggingService.info('Ölçümler başarıyla kaydedildi');
      // Supabase'e eşitle (best-effort)
      try {
        const remoteId = localStorage.getItem(`sb_patient_${patientId}`);
        if (remoteId) {
          const last = measurements[measurements.length - 1];
          if (last) {
            this.loggingService.debug('Supabase ölçüm senkronu başlıyor', { remoteId, last });
            this.supabase.upsertMeasurement(remoteId, {
              weight: last.weight,
              height: last.height,
              headCircumference: last.headCircumference,
              date: last.date
            })
            .then(() => this.loggingService.info('Supabase ölçüm senkronu tamam'))
            .catch((err) => this.loggingService.error('Supabase ölçüm senkron hatası:', err));
          } else {
            this.loggingService.warn('Supabase senkron için ölçüm bulunamadı');
          }
        } else {
          this.loggingService.warn('Supabase hasta eşleşmesi yok: sb_patient_' + patientId);
        }
      } catch (e) {
        this.loggingService.error('Supabase senkron try/catch hatası', e);
      }
    } catch (error) {
      this.loggingService.error('Ölçümler kaydedilirken hata:', error);
      throw error;
    }
  }

  addMeasurement(patientId: number, measurement: Partial<Measurement>): Measurement {
    try {
      this.loggingService.debug('Yeni ölçüm ekleniyor:', measurement);
      const existingMeasurements = this.getMeasurements(patientId);
      
      const newMeasurement: Measurement = {
        id: existingMeasurements.length > 0 ? Math.max(...existingMeasurements.map(m => m.id)) + 1 : 1,
        patientId,
        date: new Date(),
        weight: measurement.weight || 0,
        height: measurement.height || 0,
        headCircumference: measurement.headCircumference || 0,
        age: measurement.age || 0
      };

      existingMeasurements.push(newMeasurement);
      this.saveMeasurements(patientId, existingMeasurements);
      
      this.loggingService.info('Yeni ölçüm başarıyla eklendi:', newMeasurement);
      return newMeasurement;
    } catch (error) {
      this.loggingService.error('Ölçüm eklenirken hata:', error);
      throw error;
    }
  }

  createFirstMeasurement(patient: Patient): Measurement {
    try {
      this.loggingService.debug('İlk ölçüm oluşturuluyor:', patient);
      
      // Null değerleri "yok" olarak setle
      const firstMeasurement: Measurement = {
        id: Date.now(),
        patientId: patient.id,
        date: patient.createdAt || new Date(),
        weight: patient.weight || 0, // null ise 0 (yok)
        height: patient.height || 0, // null ise 0 (yok)
        headCircumference: patient.headCircumference || 0, // null ise 0 (yok)
        age: patient.age || 0
      };

      this.saveMeasurements(patient.id, [firstMeasurement]);
      this.loggingService.info('İlk ölçüm başarıyla oluşturuldu:', firstMeasurement);
      
      return firstMeasurement;
    } catch (error) {
      this.loggingService.error('İlk ölçüm oluşturulurken hata:', error);
      throw error;
    }
  }

  deleteMeasurement(patientId: number, measurementId: number): void {
    try {
      this.loggingService.debug(`Ölçüm siliniyor: ${measurementId}`);
      const measurements = this.getMeasurements(patientId);
      const filteredMeasurements = measurements.filter(m => m.id !== measurementId);
      this.saveMeasurements(patientId, filteredMeasurements);
      this.loggingService.info('Ölçüm başarıyla silindi');
    } catch (error) {
      this.loggingService.error('Ölçüm silinirken hata:', error);
      throw error;
    }
  }

  sortMeasurementsByDate(measurements: Measurement[]): Measurement[] {
    return measurements.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }
}
