import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { LanguageService } from '../../../services/language.service';

@Component({
  selector: 'app-usage-guide',
  templateUrl: './usage-guide.page.html',
  styleUrls: ['./usage-guide.page.scss'],
  standalone: false,
})
export class UsageGuidePage implements OnInit {
  constructor(
    private navCtrl: NavController,
    public languageService: LanguageService
  ) {}

  ngOnInit(): void {}

  goBack(): void {
    localStorage.setItem('shouldOpenMenu', 'true');
    this.navCtrl.navigateBack('/home');
  }
}


