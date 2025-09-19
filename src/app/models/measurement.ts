export interface Measurement {
  dateISO: string;
  ageMonths: number;
  weightKg?: number;
  lengthCm?: number;
  headCm?: number;
  // dilersen z-score alanları (weightZ, lengthZ, headZ) da eklenir
}
