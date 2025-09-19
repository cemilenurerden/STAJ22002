import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface ThemeColors {
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  border: string;
  shadow: string;
  cardBackground: string;
  headerBackground: string;
}

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private darkModeSubject = new BehaviorSubject<boolean>(false);
  public darkMode$ = this.darkModeSubject.asObservable();

  private readonly THEME_KEY = 'darkMode';
  private readonly LIGHT_THEME: ThemeColors = {
    primary: '#2b4a91',
    secondary: '#4a90e2',
    background: 'linear-gradient(to bottom, #2b4a91, #4a90e2, white)',
    surface: 'rgba(255, 255, 255, 0.95)',
    text: '#333',
    textSecondary: '#666',
    border: '#f0f0f0',
    shadow: 'rgba(0,0,0,0.1)',
    cardBackground: 'rgba(255, 255, 255, 0.95)',
    headerBackground: 'rgba(43, 74, 145, 0.9)'
  };

  private readonly DARK_THEME: ThemeColors = {
    primary: '#4a90e2',
    secondary: '#2b4a91',
    background: 'linear-gradient(to bottom, #1a1a2e, #16213e, #0f3460)',
    surface: 'rgba(30, 30, 30, 0.95)',
    text: '#ffffff',
    textSecondary: '#cccccc',
    border: '#404040',
    shadow: 'rgba(0,0,0,0.3)',
    cardBackground: 'rgba(40, 40, 40, 0.95)',
    headerBackground: 'rgba(26, 26, 46, 0.9)'
  };

  constructor() {
    this.loadThemePreference();
  }

  private loadThemePreference(): void {
    const savedTheme = localStorage.getItem(this.THEME_KEY);
    if (savedTheme !== null) {
      const isDarkMode = JSON.parse(savedTheme);
      this.darkModeSubject.next(isDarkMode);
      this.applyTheme(isDarkMode);
    } else {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      this.darkModeSubject.next(prefersDark);
      this.applyTheme(prefersDark);
    }
  }

  public toggleTheme(): void {
    const currentMode = this.darkModeSubject.value;
    const newMode = !currentMode;
    
    this.darkModeSubject.next(newMode);
    this.applyTheme(newMode);
    this.saveThemePreference(newMode);
  }

  public setTheme(isDark: boolean): void {
    this.darkModeSubject.next(isDark);
    this.applyTheme(isDark);
    this.saveThemePreference(isDark);
  }

  public isDarkMode(): boolean {
    return this.darkModeSubject.value;
  }

  private applyTheme(isDark: boolean): void {
    const theme = isDark ? this.DARK_THEME : this.LIGHT_THEME;
    const root = document.documentElement;

    // Apply CSS custom properties
    root.style.setProperty('--ion-color-primary', theme.primary);
    root.style.setProperty('--ion-color-secondary', theme.secondary);
    root.style.setProperty('--ion-background-color', theme.background);
    root.style.setProperty('--ion-text-color', theme.text);
    root.style.setProperty('--ion-text-color-secondary', theme.textSecondary);
    root.style.setProperty('--ion-border-color', theme.border);
    root.style.setProperty('--ion-shadow-color', theme.shadow);
    root.style.setProperty('--ion-card-background', theme.cardBackground);
    root.style.setProperty('--ion-header-background', theme.headerBackground);

    // Apply theme class to body
    if (isDark) {
      document.body.classList.add('dark-theme');
      document.body.classList.remove('light-theme');
    } else {
      document.body.classList.add('light-theme');
      document.body.classList.remove('dark-theme');
    }
  }

  private saveThemePreference(isDark: boolean): void {
    localStorage.setItem(this.THEME_KEY, JSON.stringify(isDark));
  }

  public getCurrentTheme(): ThemeColors {
    return this.darkModeSubject.value ? this.DARK_THEME : this.LIGHT_THEME;
  }
}
