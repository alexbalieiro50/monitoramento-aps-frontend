import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Navbar } from '../navbar/navbar';
import { Sidebar } from '../sidebar/sidebar';
import { Footer } from '../footer/footer';
import { MatSidenavModule } from '@angular/material/sidenav';
import { LayoutService } from '../../services/layout-service';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, Navbar, Sidebar, Footer, MatSidenavModule],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
  readonly layoutService = inject(LayoutService);
}
