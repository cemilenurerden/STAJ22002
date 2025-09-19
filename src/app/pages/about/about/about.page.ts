import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { LanguageService } from '../../../services/language.service';
import { Browser } from '@capacitor/browser';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-about',
  templateUrl: './about.page.html',
  styleUrls: ['./about.page.scss'],
  standalone: false,
})
export class AboutPage implements OnInit {
  constructor(
    private navCtrl: NavController,
    public languageService: LanguageService
  ) {}

  ngOnInit(): void {}

  goBack(): void {
    localStorage.setItem('shouldOpenMenu', 'true');
    this.navCtrl.navigateBack('/home');
  }

  async openKvkkHub(): Promise<void> {
    await Browser.open({ url: environment.akgunKvkkBase });
  }

  async openPrivacyPdf(): Promise<void> {
    await Browser.open({ url: environment.akgunPrivacyPdf });
  }
}
