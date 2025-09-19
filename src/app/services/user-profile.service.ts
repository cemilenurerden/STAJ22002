import { Injectable } from '@angular/core';
import { LoggingService } from './logging.service';
import { STORAGE_KEYS, DEFAULT_USER } from '../constants/patient.constants';
import { UserProfile } from '../models/user-profile.model';

@Injectable({ providedIn: 'root' })
export class UserProfileService {
  constructor(private loggingService: LoggingService) {}

  getUserProfile(): UserProfile | null {
    try {
      this.loggingService.debug('Kullanıcı profili yükleniyor...');
      const savedProfile = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
      
      if (savedProfile) {
        const profile = JSON.parse(savedProfile);
        this.loggingService.debug('Kullanıcı profili yüklendi:', profile);
        return profile;
      }
      
      this.loggingService.debug('Kayıtlı profil bulunamadı, varsayılan profil kullanılıyor');
      return null;
    } catch (error) {
      this.loggingService.error('Kullanıcı profili yüklenirken hata:', error);
      return null;
    }
  }

  saveUserProfile(profile: UserProfile): void {
    try {
      this.loggingService.debug('Kullanıcı profili kaydediliyor:', profile);
      localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
      this.loggingService.info('Kullanıcı profili başarıyla kaydedildi');
    } catch (error) {
      this.loggingService.error('Kullanıcı profili kaydedilirken hata:', error);
      throw error;
    }
  }

  getDefaultUserProfile(): UserProfile {
    return {
      fullName: DEFAULT_USER.FULL_NAME,
      profession: DEFAULT_USER.PROFESSION
    };
  }

  getUserDisplayName(profile: UserProfile | null): string {
    if (profile && profile.fullName) {
      const prefix = profile.profession === 'doctor' ? 'Dr.' : 'Hemş.';
      return `${prefix} ${profile.fullName}`;
    }
    return DEFAULT_USER.FULL_NAME;
  }

  getUserProfession(profile: UserProfile | null): string {
    if (profile && profile.profession) {
      return profile.profession === 'doctor' ? 'Doktor' : 'Hemşire';
    }
    return 'Doktor';
  }

  setMenuState(shouldOpen: boolean): void {
    try {
      localStorage.setItem(STORAGE_KEYS.SHOULD_OPEN_MENU, shouldOpen.toString());
      this.loggingService.debug('Menü durumu ayarlandı:', shouldOpen);
    } catch (error) {
      this.loggingService.error('Menü durumu ayarlanırken hata:', error);
    }
  }

  getMenuState(): boolean {
    try {
      const shouldOpen = localStorage.getItem(STORAGE_KEYS.SHOULD_OPEN_MENU);
      const result = shouldOpen === 'true';
      this.loggingService.debug('Menü durumu alındı:', result);
      return result;
    } catch (error) {
      this.loggingService.error('Menü durumu alınırken hata:', error);
      return false;
    }
  }

  clearMenuState(): void {
    try {
      localStorage.removeItem(STORAGE_KEYS.SHOULD_OPEN_MENU);
      this.loggingService.debug('Menü durumu temizlendi');
    } catch (error) {
      this.loggingService.error('Menü durumu temizlenirken hata:', error);
    }
  }
}
