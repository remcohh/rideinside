import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { StravaAuthRoutingModule } from './strava_auth-routing.module';

import { StravaAuthPage } from './strava_auth.page';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    StravaAuthRoutingModule
  ],
  declarations: [StravaAuthPage]
})
export class StravaAuthModule {}
