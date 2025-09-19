import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { UsageGuidePageRoutingModule } from './usage-guide-routing.module';
import { UsageGuidePage } from './usage-guide.page';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, UsageGuidePageRoutingModule],
  declarations: [UsageGuidePage]
})
export class UsageGuidePageModule {}


