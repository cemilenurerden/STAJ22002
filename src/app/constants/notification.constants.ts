export const WEEKDAYS = {
  SUNDAY: 0,
  MONDAY: 1,
  TUESDAY: 2,
  WEDNESDAY: 3,
  THURSDAY: 4,
  FRIDAY: 5,
  SATURDAY: 6
} as const;

export const WEEKDAY_LABELS = {
  [WEEKDAYS.SUNDAY]: 'Pazar',
  [WEEKDAYS.MONDAY]: 'Pazartesi',
  [WEEKDAYS.TUESDAY]: 'Salı',
  [WEEKDAYS.WEDNESDAY]: 'Çarşamba',
  [WEEKDAYS.THURSDAY]: 'Perşembe',
  [WEEKDAYS.FRIDAY]: 'Cuma',
  [WEEKDAYS.SATURDAY]: 'Cumartesi'
} as const;

export const DEFAULT_SETTINGS: {
  routineReminderEnabled: boolean;
  routineReminderTime: string;
  routineReminderDays: number[];
  criticalLocalAlertsEnabled: boolean;
} = {
  routineReminderEnabled: true,
  routineReminderTime: '09:30:00',
  routineReminderDays: [WEEKDAYS.MONDAY, WEEKDAYS.THURSDAY],
  criticalLocalAlertsEnabled: true
};

export const NOTIFICATION_IDS = {
  ROUTINE_START: 3000,
  ROUTINE_END: 3100,
  CRITICAL: 'critical',
  TEST: 'test'
} as const;

export const ERROR_MESSAGES = {
  SETTINGS_LOAD: 'Ayarlar yüklenirken hata oluştu',
  SETTINGS_SAVE: 'Ayarlar kaydedilirken hata oluştu',
  NOTIFICATION_SEND: 'Bildirim gönderilirken hata oluştu',
  PERMISSION_DENIED: 'Bildirim izni verilmedi'
} as const;

export const SUCCESS_MESSAGES = {
  SETTINGS_SAVED: 'Ayarlar başarıyla kaydedildi',
  NOTIFICATION_SENT: 'Bildirim gönderildi',
  PERMISSION_GRANTED: 'Bildirim izni verildi'
} as const;
