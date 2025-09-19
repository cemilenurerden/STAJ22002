import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'home',
    redirectTo: 'tabs',
    pathMatch: 'full'
  },

  {
    path: '',
    redirectTo: 'welcome',
    pathMatch: 'full'
  },
  {
    path: 'welcome',
    loadChildren: () => import('./pages/welcome/welcome.module').then( m => m.WelcomePageModule)
  },
  {
    path: 'add-patient',
    loadChildren: () => import('./pages/addPatient/add-patient/add-patient.module').then( m => m.AddPatientPageModule)
  },
  {
    path: 'patient-list',
    loadChildren: () => import('./pages/patientList/patient-list/patient-list.module').then( m => m.PatientListPageModule)
  },
  {
    path: 'patient-detail',
    loadChildren: () => import('./pages/patientDetail/patient-detail/patient-detail.module').then( m => m.PatientDetailPageModule)
  },
  {
    path: 'percentil-chart',
    loadChildren: () => import('./pages/percentilChart/percentil-chart/percentil-chart.module').then( m => m.PercentilChartPageModule)
  },
  {
    path: 'settings',
    loadChildren: () => import('./pages/settings/settings/settings.module').then( m => m.SettingsPageModule)
  },

  {
    path: 'chatbot',
    loadChildren: () => import('./pages/chatbot/chatbot.module').then( m => m.ChatbotPageModule)
  },

  {
    path: 'about',
    loadChildren: () => import('./pages/about/about/about.module').then( m => m.AboutPageModule)
  },
  {
    path: 'usage-guide',
    loadChildren: () => import('./pages/usageGuide/usage-guide/usage-guide.module').then( m => m.UsageGuidePageModule)
  },
  {
    path: 'contact-page',
    loadChildren: () => import('./pages/contact/contact/contact.module').then( m => m.ContactPageModule)
  },
  {
    path: 'settings/notification-settings',
    loadChildren: () => import('./pages/settings/notification-settings/notification-settings-routing.module').then( m => m.NotificationSettingsPageRoutingModule)
  },
  {
    path: 'tabs',
    loadChildren: () => import('./pages/tabs/tabs.module').then( m => m.TabsPageModule)
  },
  {
    path: 'notes',
    loadChildren: () => import('./pages/notes/notes/notes.module').then( m => m.NotesPageModule)
  },
  {
    path: 'about',
    loadChildren: () => import('./pages/about/about/about.module').then( m => m.AboutPageModule)
  },
  {
    path: 'modal-radio',
    loadChildren: () => import('./pages/modal-radio/modal-radio.module').then( m => m.ModalRadioPageModule)
  },
  {
    path: 'gebe-takip',
    loadChildren: () => import('./pages/gebeTakip/gebe-takip/gebe-takip.module').then( m => m.GebeTakipPageModule)
  }






];
  

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
