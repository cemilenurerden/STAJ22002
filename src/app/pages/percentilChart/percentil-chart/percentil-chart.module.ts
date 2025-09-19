import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PercentilChartPageRoutingModule } from './percentil-chart-routing.module';

import { PercentilChartPage } from './percentil-chart.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PercentilChartPageRoutingModule
  ],
  declarations: [PercentilChartPage]
})
export class PercentilChartPageModule {}
