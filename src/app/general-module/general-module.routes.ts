import { Routes } from '@angular/router';
 
// import { SuccessMsgComponent } from './success-msg/success-msg.component'; NEED TO RESOLVED

import { LoginComponent } from './login/login.component';

// import { ForgotPaswordComponent } from './forgot-pasword/forgot-pasword.component'; NEED TO RESOLVED

import { AboutUsComponent } from './about-us/about-us.component';

import { ContactUsComponent } from './contact-us/contact-us.component';

import { FaqComponentComponent } from './faq-component/faq-component.component';

import { CreateAccountComponent } from './create-account/create-account.component';

import { PrivacyPolicyComponent } from './privacy-policy/privacy-policy.component';

import { ResetPasswordComponent } from './reset-password/reset-password.component';

// import { TermsAndConditionComponent } from './terms-and-condition/terms-and-condition.component'; NEED TO RESOLVED

import { CancelCoverComponent } from './cancel-cover/cancel-cover.component';

import { NotFoundComponent } from './not-found/not-found.component';
 
// import { RouteguardService } from '../routeguard.service';     NEED TO RESOLVED
 
export const GENERAL_ROUTES: Routes = [

  {

    path: 'thank-you',

    // component: SuccessMsgComponent,NEED TO RESOLVED

    // canActivate: [RouteguardService],NEED TO RESOLVED

  },

  { path: 'login', component: LoginComponent },

//   { path: 'forgot-password', component: ForgotPaswordComponent }, NEED TO RESOLVED

  { path: 'about-us', component: AboutUsComponent },

  { path: 'contact-us', component: ContactUsComponent },

  { path: 'faq-component', component: FaqComponentComponent },

  { path: 'create-account', component: CreateAccountComponent },

  { path: 'privacy-policy', component: PrivacyPolicyComponent },

  { path: 'reset-password/:id', component: ResetPasswordComponent },

//   { path: 'terms-and-condition', component: TermsAndConditionComponent }, NEED TO RESOLVED

  { path: 'cancel-cover', component: CancelCoverComponent },

  { path: '404', component: NotFoundComponent },

];

 