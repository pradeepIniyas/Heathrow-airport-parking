import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { NgClass, NgFor, NgIf } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { GlobalService } from '../general-module/global.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [NgIf, NgFor, NgClass, RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent implements OnInit {
  bindUserloginname: any[] = [];
  passValuelogingetID: string | number | undefined;
  isLoggedIn = false;
  navbarOpen = false;
  dropdownOpen = false;

  private router = inject(Router);
  private service = inject(GlobalService);
  private cdr = inject(ChangeDetectorRef);

  toggleNavbar() {
    this.navbarOpen = !this.navbarOpen;
  }

  toggleDropdown() {
    this.dropdownOpen = !this.dropdownOpen;
  }

  logoutcustomerhome() {
    localStorage.removeItem('customerLogindetails');
    localStorage.removeItem('customerNoLogindetails');
    sessionStorage.removeItem('checkBoxvalueStorage');
    localStorage.removeItem('getCustomerExpriyDate');
    this.router.navigate(['/home']).then(() => {
      window.location.reload();
    });
  }

  ngOnInit() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.checkUserLogin();
  }

  checkUserLogin() {
    const rawUserData =
      this.service.passUserDetailsCookiesData ||
      localStorage.getItem('customerLogindetails') ||
      localStorage.getItem('customerNoLogindetails');

    // If nothing stored or explicitly "null"/"undefined", clear state.
    if (!rawUserData || rawUserData === 'null' || rawUserData === 'undefined') {
      this.bindUserloginname = [];
      this.passValuelogingetID = undefined;
      this.isLoggedIn = false;
      this.cdr.markForCheck();
      return;
    }

    let parsed: any = rawUserData;
    if (typeof rawUserData === 'string') {
      try {
        parsed = JSON.parse(rawUserData);
      } catch {
        // leave parsed as raw string if parsing fails
        parsed = null;
      }
    }

    const result = parsed?.response?.result?.[0] ?? parsed?.result?.[0] ?? parsed;
    const candidateId = parsed?.id ?? result?.user_id ?? result?.id;

    if (!result || !candidateId) {
      this.bindUserloginname = [];
      this.passValuelogingetID = undefined;
      this.isLoggedIn = false;
      this.cdr.markForCheck();
      return;
    }

    this.passValuelogingetID = candidateId;
    this.bindUserloginname = [result];
    this.isLoggedIn = true;
    this.cdr.markForCheck();
  }

  isActive(url: string): boolean {
    return this.router.url === url;
  }
}
