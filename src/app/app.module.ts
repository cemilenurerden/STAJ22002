import { forwardRef, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common'; // ngClass gibi direktifler için gerekli

import { IonicModule, IonicRouteStrategy } from '@ionic/angular';
import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';




import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { FloatingDockComponent } from './components/floating-dock/floating-dock.component';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { Api } from './providers/api/api';
import { HTTP } from '@ionic-native/http/ngx';
import { ServiceManager } from './providers/serviceManager/serviceManager';
import { ServiceList } from './providers/serviceManager/serviceList';
import { C_Utils } from './providers/utils/utils';
import { CryptoService } from './providers/utils/encrypt';

@NgModule({

  declarations: [
    AppComponent,
    FloatingDockComponent,
  ],
  imports: [
    BrowserModule,
    IonicModule.forRoot(),
    AppRoutingModule,
    HttpClientModule,
    CommonModule, // ngClass ve diğer Angular direktifleri için
    TranslateModule.forRoot(),
  ],
  providers: [
    Api,
    ServiceManager,
    ServiceList,
    C_Utils,
    CryptoService,
    // C_HazirMetodlar,  
    HTTP,
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy }
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
