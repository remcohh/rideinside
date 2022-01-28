import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RideRoutingModule } from './ride-routing.module';

import { RidePage } from './ride.page';
import {ComponentsModule} from "../components.module";


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        IonicModule,
        ComponentsModule,
      RideRoutingModule,
    ],
  declarations: [RidePage]
})
export class RideModule {}
