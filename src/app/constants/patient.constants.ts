export const PATIENT_LIMITS = {
  MIN_AGE: 0,
  MAX_AGE: 150,
  MIN_HEIGHT: 40,
  MIN_WEIGHT: 1,
  MIN_HEAD_CIRCUMFERENCE: 31,
  MAX_HEAD_CIRCUMFERENCE: 54
} as const;

export const PATIENT_MESSAGES = {
  SAVED: 'Hasta başarıyla kaydedildi!',
  UPDATED: 'Hasta başarıyla güncellendi!',
  NOT_FOUND: 'Hasta bulunamadı',
  SAVE_ERROR: 'Hasta kaydedilirken hata oluştu. Lütfen tekrar deneyin.',
  LOAD_ERROR: 'Hasta yüklenirken hata oluştu',
  REQUIRED_FIELDS: 'Lütfen gerekli alanları doldurun',
  AGE_REQUIRED: 'Yaş alanı gerekli',
  MEASUREMENT_ERRORS: 'Lütfen ölçüm hatalarını düzeltin',
  VALIDATION_ERRORS: 'Lütfen validasyon hatalarını düzeltin'
} as const;

export const VALIDATION_MESSAGES = {
  WEIGHT_MIN: 'Ağırlık en az 1 kg olmalıdır',
  HEIGHT_MIN: 'Boy en az 40 cm olmalıdır',
  HEAD_MIN: 'Baş çevresi en az 31 cm olmalıdır',
  HEAD_MAX: 'Baş çevresi en fazla 54 cm olmalıdır'
} as const;

export const UI_CONSTANTS = {
  TOAST_DURATION: 2000,
  NAVIGATION_DELAY: 1500,
  CARD_SCALE_HIGHLIGHT: 1.05,
  CARD_SCALE_DIM: 0.95,
  CARD_OPACITY_DIM: 0.4,
  CARD_FILTER_DIM: 'grayscale(50%)'
} as const;

export const STORAGE_KEYS = {
  PATIENTS: 'patients',
  USER_PROFILE: 'userProfile',
  EDITING_PATIENT: 'editingPatient',
  VIEWING_PATIENT: 'viewingPatient',
  SHOULD_OPEN_MENU: 'shouldOpenMenu'
} as const;

export const DEFAULT_USER = {
  FULL_NAME: 'Dr. Hafizegül Kılıç',
  PROFESSION: 'doctor'
} as const;
