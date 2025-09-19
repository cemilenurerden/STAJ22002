import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { environment } from '../../environments/environment';

export interface SupabasePatientRow {
  id: string; // uuid
  name?: string | null;
  first_name?: string | null;
  last_name?: string | null;
  gender?: 'male' | 'female' | 'other' | string | null;
  age_months?: number | null;
  created_at?: string | null;
}

export interface SupabaseMeasurementRow {
  id: number;
  patient_id: string; // uuid
  value?: number | null;
  type?: 'weight' | 'height' | 'head_circumference' | string | null;
  unit?: string | null;
  measured_at?: string | null;
}

@Injectable({ providedIn: 'root' })
export class SupabaseService {
  private client: SupabaseClient;

  constructor() {
    // Tekil SupabaseClient oluştur (HMR/yeniden yüklemelerde kilit hatasını önler)
    const w = window as any;
    if (!w.__supabaseClient) {
      w.__supabaseClient = createClient(environment.supabaseUrl, environment.supabaseAnonKey, {
        auth: {
          // Auth kullanmıyoruz; kilitleri tetiklememek için oturum kalıcılığını kapat
          persistSession: false,
          autoRefreshToken: false,
          detectSessionInUrl: false,
          storageKey: 'mediapercent_auth'
        }
      });
    }
    this.client = w.__supabaseClient as SupabaseClient;
  }

  async createPatientFromLocal(p: { firstName: string; lastName: string; gender: string; age: number; createdAt?: Date; }): Promise<SupabasePatientRow> {
    // Validate input parameters
    if (!p.firstName || !p.lastName || !p.gender) {
      console.error('Invalid patient data:', p);
      throw new Error(`Invalid patient data: firstName=${p.firstName}, lastName=${p.lastName}, gender=${p.gender}`);
    }

    // Not: 'name' kolonu şemada yoksa göndermeyin
    const payload = {
      first_name: p.firstName,
      last_name: p.lastName,
      gender: this.normalizeGender(p.gender),
      age_months: p.age,
      created_at: (p.createdAt || new Date()).toISOString()
    };

    console.log('Sending payload to Supabase:', payload);

    const { data, error } = await this.client.from('patients').insert(payload).select().single();
    if (error) throw error;
    return data as SupabasePatientRow;
  }

  async upsertMeasurement(patientId: string, m: { weight?: number; height?: number; headCircumference?: number; date?: Date; type?: string; value?: number; }): Promise<void> {
    const when = (m.date || new Date()).toISOString();
    const rows: SupabaseMeasurementRow[] = [] as any;
    if (m.value != null && m.type) {
      rows.push({ patient_id: patientId, value: m.value, type: m.type as any, unit: 'metric', measured_at: when } as any);
    } else {
      if (m.weight != null) rows.push({ patient_id: patientId, value: m.weight, type: 'weight', unit: 'kg', measured_at: when } as any);
      if (m.height != null) rows.push({ patient_id: patientId, value: m.height, type: 'height', unit: 'cm', measured_at: when } as any);
      if (m.headCircumference != null) rows.push({ patient_id: patientId, value: m.headCircumference, type: 'head_circumference', unit: 'cm', measured_at: when } as any);
    }
    if (!rows.length) return;
    const { error } = await this.client.from('measurements').insert(rows);
    if (error) throw error;
  }

  async listPatients(): Promise<SupabasePatientRow[]> {
    const { data, error } = await this.client.from('patients').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    return data as SupabasePatientRow[];
  }

  async listMeasurements(patientId: string): Promise<SupabaseMeasurementRow[]> {
    const { data, error } = await this.client
      .from('measurements')
      .select('*')
      .eq('patient_id', patientId)
      .order('measured_at', { ascending: false });
    if (error) throw error;
    return data as SupabaseMeasurementRow[];
  }

  async deletePatient(patientId: string): Promise<void> {
    try {
      // Önce ölçümleri sil
      const { error: measurementsError } = await this.client
        .from('measurements')
        .delete()
        .eq('patient_id', patientId);
      
      if (measurementsError) {
        console.warn('Ölçümler silinirken hata:', measurementsError);
      }

      // Sonra hastayı sil
      const { error: patientError } = await this.client
        .from('patients')
        .delete()
        .eq('id', patientId);
      
      if (patientError) throw patientError;
    } catch (error) {
      console.error('Hasta silinirken hata:', error);
      throw error;
    }
  }

  private normalizeGender(g: string): 'male' | 'female' | 'other' {
    const s = (g || '').toLowerCase();
    if (s.startsWith('m') || s.startsWith('e')) return 'male';
    if (s.startsWith('f') || s.startsWith('k')) return 'female';
    return 'other';
  }
}


