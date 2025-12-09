import { Routes } from '@angular/router';
 
import { HomeComponent } from './home/home.component';
import { AirportDealsComponent } from './airport-deals/airport-deals.component';
import { BookingFormComponent } from './booking-form/booking-form.component';
import { ManageBookingComponent } from './manage-booking/manage-booking.component';
// import { MoreInfoBookingComponent } from './more-info-booking/more-info-booking.component'; NEED TO RESOLVED
import { ChangeScheduleComponent } from './change-schedule/change-schedule.component';
 
export const PARKING_ROUTES: Routes = [
  { path: '', component: HomeComponent },
  { path: 'home', component: HomeComponent },
  { path: 'port-deals', component: AirportDealsComponent },
  { path: 'booking-form/:id/:Parkingname/:price/:logo/:compname', component: BookingFormComponent },
  { path: 'manage-booking', component: ManageBookingComponent },
//   { path: 'more-info-booking/:id/:servicetype', component: MoreInfoBookingComponent }, NEED TO RESOLVED
  { path: 'change-schedule/:id', component: ChangeScheduleComponent },
];