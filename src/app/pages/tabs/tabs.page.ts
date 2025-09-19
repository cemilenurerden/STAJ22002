import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter, Subscription } from 'rxjs';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss'],
  standalone: false,
})
export class TabsPage implements OnInit, OnDestroy {
  activeTab: 'home' | 'reports' = 'home';
  private sub?: Subscription;

  constructor(
    private router: Router,
    public languageService: LanguageService
  ) {}

  ngOnInit(): void {
    // İlk açılışta aktif sekmeyi URL'den belirle
    this.activeTab = this.router.url.includes('/tabs/reports') ? 'reports' : 'home';

    // URL değiştikçe aktif sekmeyi senkron tut
    this.sub = this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        const current = e.urlAfterRedirects ?? e.url;
        this.activeTab = current.includes('/tabs/reports') ? 'reports' : 'home';
      });
  }

  setActiveTab(tab: 'home' | 'reports'): void {
    if (this.activeTab === tab) return;          // aynı sekmeye basıldıysa boşuna gezinme
    
    // Hızlı geçiş - anında aktif tab'ı değiştir
    this.activeTab = tab;
    
    // Hızlı navigation - animasyonları kapat
    this.router.navigate(['/tabs', tab], { 
      skipLocationChange: false,
      replaceUrl: false,
      // Sayfa geçiş animasyonlarını kapat
      state: { animation: false }
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}

