import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'ride',
    pathMatch: 'full'
  },
  {
    path: 'ride',
    loadChildren: () => import('./ride/ride.module').then(m => m.RideModule)
  },
  {
    path: 'interval',
    loadChildren: () => import('./ride/ride.module').then(m => m.RideModule) // temp
  },
  {
    path: 'scenic',
    loadChildren: () => import('./ride/ride.module').then(m => m.RideModule) // temp
  },
  {
    path: 'games',
    loadChildren: () => import('./ride/ride.module').then(m => m.RideModule) // temp
  },
  {
    path: 'settings',
    loadChildren: () => import('./settings/settings.module').then(m => m.SettingsModule)
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
