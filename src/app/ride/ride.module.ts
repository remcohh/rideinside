import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RideRoutingModule } from './ride-routing.module';

import { RidePage } from './ride.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RideRoutingModule
  ],
  declarations: [RidePage]
})
export class RideModule {}
