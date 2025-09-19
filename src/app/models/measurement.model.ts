export interface Measurement {
  id: number;
  patientId: number;
  date: Date;
  weight: number;
  height: number;
  headCircumference: number;
  age: number;
  weightPercentile?: number;
  heightPercentile?: number;
  headCircumferencePercentile?: number;
  generalPercentile?: number;
  isSwiped?: boolean;
}
