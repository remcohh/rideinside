import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { StravaAuthPage } from './strava_auth.page';

const routes: Routes = [
  {
    path: '',
    component: StravaAuthPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class StravaAuthRoutingModule {}
