import { Routes } from '@angular/router';
import { GlobalHeaderFooterComponent } from './global-header-footer/global-header-footer.component';
 
export const routes: Routes = [
  {
    path: '',
    component: GlobalHeaderFooterComponent,
    children: [
    //   {
    //     path: '',
    //     loadChildren: () =>NEED TO RESOLVED
    //       import('./parking-module/parking.routes').then(
    //         (m) => m.PARKING_ROUTES
    //       ),
    //   },
    //   {
    //     path: '',
    //     loadChildren: () =>
    //       import('./general-module/general.routes').then(
    //         (m) => m.GENERAL_ROUTES                                NEED TO RESOLVED
    //       ),
    //   },
    ],
  },
  { path: '**', redirectTo: '/404' }
];