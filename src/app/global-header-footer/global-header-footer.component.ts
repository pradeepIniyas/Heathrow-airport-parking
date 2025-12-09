import { Component } from '@angular/core';
import { HeaderComponent } from "../header/header.component";
import { FooterComponent } from "../footer/footer.component";
import { RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-global-header-footer',
  standalone: true,
  imports: [HeaderComponent, FooterComponent, RouterOutlet],
  templateUrl: './global-header-footer.component.html',
  styleUrl: './global-header-footer.component.css'
})
export class GlobalHeaderFooterComponent {

}
