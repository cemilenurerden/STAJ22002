import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { GebeTakipPage } from './gebe-takip.page';

const routes: Routes = [
  {
    path: '',
    component: GebeTakipPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class GebeTakipPageRoutingModule {}
