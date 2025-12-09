 
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
// import { ParkingServicesService } from './parking-module/parking-services.service';  NEED TO BE RESOLVED
 
export const RouteguardService: CanActivateFn = (route, state) => {
  // const service = inject(ParkingServicesService); NEED TO BE RESOLVED
  const router = inject(Router);
 
  // if (service.passUserDetailsCookiesData) {
  //   return true; // user logged in  NEED TO RESOLVED
  // }
 
  router.navigate(['/login', { URL: state.url }]);
  return false;
};