import { Injectable } from '@angular/core';
import { Measurement } from '../models/measurement';

export interface RiskFlags {
  type: 'warning' | 'critical';
  message: string;
  severity: number; // 1-5 arası
}

@Injectable({ providedIn: 'root' })
export class RiskService {

  // Basit eşik değerleri (gerçek uygulamada WHO z-score kullanılmalı)
  private readonly WEIGHT_THRESHOLDS = {
    // Yaş aylarına göre minimum kilo (kg) - örnek değerler
    0: 2.5,   // 0-1 ay
    1: 3.5,   // 1-2 ay
    2: 4.5,   // 2-3 ay
    3: 5.5,   // 3-4 ay
    4: 6.0,   // 4-5 ay
    5: 6.5,   // 5-6 ay
    6: 7.0,   // 6-7 ay
    12: 8.5,  // 12-13 ay
    18: 10.0, // 18-19 ay
    24: 11.5, // 24-25 ay
    36: 13.0  // 36-37 ay
  };

  private readonly LENGTH_THRESHOLDS = {
    // Yaş aylarına göre minimum boy (cm) - örnek değerler
    0: 45,    // 0-1 ay
    1: 50,    // 1-2 ay
    2: 54,    // 2-3 ay
    3: 57,    // 3-4 ay
    4: 60,    // 4-5 ay
    5: 62,    // 5-6 ay
    6: 64,    // 6-7 ay
    12: 70,   // 12-13 ay
    18: 76,   // 18-19 ay
    24: 82,   // 24-25 ay
    36: 88    // 36-37 ay
  };

  private readonly HEAD_THRESHOLDS = {
    // Yaş aylarına göre minimum baş çevresi (cm) - örnek değerler
    0: 32,    // 0-1 ay
    1: 34,    // 1-2 ay
    2: 36,    // 2-3 ay
    3: 37,    // 3-4 ay
    4: 38,    // 4-5 ay
    5: 39,    // 5-6 ay
    6: 40,    // 6-7 ay
    12: 43,   // 12-13 ay
    18: 45,   // 18-19 ay
    24: 46,   // 24-25 ay
    36: 47    // 36-37 ay
  };

  // Düşük kilo kontrolü
  private isLowWeightForAge(ageMonths: number, weightKg: number): boolean {
    const threshold = this.getThresholdForAge(ageMonths, this.WEIGHT_THRESHOLDS);
    return weightKg < threshold;
  }

  // Düşük boy kontrolü
  private isLowLengthForAge(ageMonths: number, lengthCm: number): boolean {
    const threshold = this.getThresholdForAge(ageMonths, this.LENGTH_THRESHOLDS);
    return lengthCm < threshold;
  }

  // Düşük baş çevresi kontrolü
  private isLowHeadForAge(ageMonths: number, headCm: number): boolean {
    const threshold = this.getThresholdForAge(ageMonths, this.HEAD_THRESHOLDS);
    return headCm < threshold;
  }

  // Yaş için eşik değer bulma
  private getThresholdForAge(ageMonths: number, thresholds: { [key: number]: number }): number {
    const ages = Object.keys(thresholds).map(Number).sort((a, b) => a - b);
    
    for (let i = ages.length - 1; i >= 0; i--) {
      if (ageMonths >= ages[i]) {
        return thresholds[ages[i]];
      }
    }
    
    return thresholds[ages[0]] || 0;
  }

  // Büyüme hızı hesaplama
  private calculateVelocity(previous: Measurement, current: Measurement) {
    const monthsDiff = Math.max(1, current.ageMonths - previous.ageMonths);
    
    return {
      weightVelocity: current.weightKg && previous.weightKg 
        ? (current.weightKg - previous.weightKg) / monthsDiff 
        : undefined,
      lengthVelocity: current.lengthCm && previous.lengthCm 
        ? (current.lengthCm - previous.lengthCm) / monthsDiff 
        : undefined,
      headVelocity: current.headCm && previous.headCm 
        ? (current.headCm - previous.headCm) / monthsDiff 
        : undefined
    };
  }

  // Risk bayraklarını üret
  getRiskFlags(measurements: Measurement[]): RiskFlags[] {
    if (!measurements.length) return [];

    const flags: RiskFlags[] = [];
    const sortedMeasurements = [...measurements].sort((a, b) => 
      new Date(a.dateISO).getTime() - new Date(b.dateISO).getTime()
    );
    
    const latest = sortedMeasurements[sortedMeasurements.length - 1];

    // Düşük kilo kontrolü
    if (latest.weightKg && this.isLowWeightForAge(latest.ageMonths, latest.weightKg)) {
      flags.push({
        type: 'critical',
        message: `Kilo yaşıtlarına göre düşük (${latest.weightKg}kg)`,
        severity: 4
      });
    }

    // Düşük boy kontrolü
    if (latest.lengthCm && this.isLowLengthForAge(latest.ageMonths, latest.lengthCm)) {
      flags.push({
        type: 'warning',
        message: `Boy yaşıtlarına göre düşük (${latest.lengthCm}cm)`,
        severity: 3
      });
    }

    // Düşük baş çevresi kontrolü
    if (latest.headCm && this.isLowHeadForAge(latest.ageMonths, latest.headCm)) {
      flags.push({
        type: 'critical',
        message: `Baş çevresi yaşıtlarına göre düşük (${latest.headCm}cm)`,
        severity: 4
      });
    }

    // Büyüme hızı kontrolü (en az 2 ölçüm gerekli)
    if (sortedMeasurements.length >= 2) {
      const previous = sortedMeasurements[sortedMeasurements.length - 2];
      const velocity = this.calculateVelocity(previous, latest);

      // Kilo artış hızı kontrolü
      if (velocity.weightVelocity !== undefined) {
        if (velocity.weightVelocity < 0.1) {
          flags.push({
            type: 'critical',
            message: 'Kilo artış hızı çok düşük',
            severity: 5
          });
        } else if (velocity.weightVelocity < 0.3) {
          flags.push({
            type: 'warning',
            message: 'Kilo artış hızı düşük',
            severity: 3
          });
        }
      }

      // Boy uzama hızı kontrolü
      if (velocity.lengthVelocity !== undefined) {
        if (velocity.lengthVelocity < 0.3) {
          flags.push({
            type: 'warning',
            message: 'Boy uzama hızı düşük',
            severity: 3
          });
        }
      }

      // Baş çevresi büyüme hızı kontrolü
      if (velocity.headVelocity !== undefined) {
        if (velocity.headVelocity < 0.2) {
          flags.push({
            type: 'critical',
            message: 'Baş çevresi büyüme hızı düşük',
            severity: 4
          });
        }
      }
    }

    // Severity'ye göre sırala (en kritik önce)
    return flags.sort((a, b) => b.severity - a.severity);
  }

  // Basit risk skoru hesaplama (0-100)
  calculateRiskScore(measurements: Measurement[]): number {
    const flags = this.getRiskFlags(measurements);
    if (flags.length === 0) return 0;

    const totalSeverity = flags.reduce((sum, flag) => sum + flag.severity, 0);
    const maxPossibleSeverity = flags.length * 5;
    
    return Math.round((totalSeverity / maxPossibleSeverity) * 100);
  }

  // Özet risk durumu
  getRiskSummary(measurements: Measurement[]): { level: 'low' | 'medium' | 'high', message: string } {
    const score = this.calculateRiskScore(measurements);
    
    if (score === 0) {
      return { level: 'low', message: 'Risk yok' };
    } else if (score <= 30) {
      return { level: 'low', message: 'Düşük risk' };
    } else if (score <= 60) {
      return { level: 'medium', message: 'Orta risk' };
    } else {
      return { level: 'high', message: 'Yüksek risk' };
    }
  }
}
