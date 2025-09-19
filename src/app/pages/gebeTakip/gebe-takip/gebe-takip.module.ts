import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { GebeTakipPageRoutingModule } from './gebe-takip-routing.module';

import { GebeTakipPage } from './gebe-takip.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    GebeTakipPageRoutingModule
  ],
  declarations: [GebeTakipPage]
})
export class GebeTakipPageModule {}
