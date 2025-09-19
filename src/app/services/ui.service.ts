import { Injectable } from '@angular/core';
import { LoggingService } from './logging.service';
import { UI_CONSTANTS } from '../constants/patient.constants';

@Injectable({ providedIn: 'root' })
export class UIService {
  constructor(private loggingService: LoggingService) {}

  highlightCard(cardElement: HTMLElement): void {
    try {
      cardElement.style.transform = `scale(${UI_CONSTANTS.CARD_SCALE_HIGHLIGHT})`;
      cardElement.style.boxShadow = '0 8px 25px rgba(0,0,0,0.3)';
      cardElement.style.border = '2px solid var(--ion-color-primary)';
      this.loggingService.debug('Kart vurgulandı');
    } catch (error) {
      this.loggingService.error('Kart vurgulanırken hata:', error);
    }
  }

  dimCard(cardElement: HTMLElement): void {
    try {
      cardElement.style.opacity = UI_CONSTANTS.CARD_OPACITY_DIM.toString();
      cardElement.style.transform = `scale(${UI_CONSTANTS.CARD_SCALE_DIM})`;
      cardElement.style.filter = UI_CONSTANTS.CARD_FILTER_DIM;
      this.loggingService.debug('Kart soluklaştırıldı');
    } catch (error) {
      this.loggingService.error('Kart soluklaştırılırken hata:', error);
    }
  }

  resetCard(cardElement: HTMLElement): void {
    try {
      cardElement.style.transform = '';
      cardElement.style.boxShadow = '';
      cardElement.style.border = '';
      cardElement.style.opacity = '';
      cardElement.style.filter = '';
      this.loggingService.debug('Kart sıfırlandı');
    } catch (error) {
      this.loggingService.error('Kart sıfırlanırken hata:', error);
    }
  }

  searchInCards(searchTerm: string): void {
    try {
      this.loggingService.debug('Kartlarda arama yapılıyor:', searchTerm);
      const cards = document.querySelectorAll('.home-card');
      
      cards.forEach((card: Element) => {
        if (card instanceof HTMLElement) {
          const keywords = card.getAttribute('data-keywords') || '';
          const cardText = card.textContent?.toLowerCase() || '';
          
          if (keywords.toLowerCase().includes(searchTerm) || cardText.includes(searchTerm)) {
            this.highlightCard(card);
          } else {
            this.dimCard(card);
          }
        }
      });
      
      this.loggingService.info(`${cards.length} kartta arama tamamlandı`);
    } catch (error) {
      this.loggingService.error('Kartlarda arama yapılırken hata:', error);
    }
  }

  resetAllCards(): void {
    try {
      this.loggingService.debug('Tüm kartlar sıfırlanıyor');
      const cards = document.querySelectorAll('.home-card');
      
      cards.forEach((card: Element) => {
        if (card instanceof HTMLElement) {
          this.resetCard(card);
        }
      });
      
      this.loggingService.info(`${cards.length} kart sıfırlandı`);
    } catch (error) {
      this.loggingService.error('Kartlar sıfırlanırken hata:', error);
    }
  }
}
