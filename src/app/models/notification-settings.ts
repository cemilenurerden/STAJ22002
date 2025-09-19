export interface NotificationSettings {
  routineReminderEnabled: boolean;
  routineReminderTime: string;      // "09:30:00"
  routineReminderDays: number[];    // [1,4]  (0=PAZ)
  criticalLocalAlertsEnabled: boolean; // kritik durumda yerel bildirim
}
