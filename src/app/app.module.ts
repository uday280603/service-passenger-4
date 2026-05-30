import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PassengerDashboardComponent } from './passenger/component/passenger-dashboard/passenger-dashboard.component';
import { PassengerCardComponent } from './passenger/component/passenger-card/passenger-card.component';
import { PassengeCountComponent } from './passenger/component/passenge-count/passenge-count.component';
import { GetConfirmComponent } from './passenger/component/get-confirm/get-confirm.component';
import { MaterialModule } from './passenger/module/material.module';

@NgModule({
  declarations: [
    AppComponent,
    PassengerDashboardComponent,
    PassengerCardComponent,
    PassengeCountComponent,
    GetConfirmComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MaterialModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
