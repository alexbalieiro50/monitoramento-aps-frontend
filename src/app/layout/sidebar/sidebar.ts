import { Component, inject, Input } from '@angular/core';

import { RouterLink, RouterLinkActive } from '@angular/router';

import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { LayoutService } from '../../services/layout-service';

interface MenuGroup {
  title: string;
  items: {
    icon: string;
    label: string;
    route: string;
  }[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, MatListModule, MatIconModule, MatButtonModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {

  layoutService = inject(LayoutService);

  @Input()
  collapsed = false;
  
  menu: MenuGroup[] = [
    {
      title: 'Geral',
      items: [
        {
          icon: 'dashboard',
          label: 'Dashboard',
          route: '/',
        },
      ],
    },
    {
      title: 'Monitoramento',
      items: [
        {
          icon: 'monitoring',
          label: 'Indicadores',
          route: '/indicadores',
        },
        {
          icon: 'groups',
          label: 'Equipes',
          route: '/equipes',
        },
        {
          icon: 'badge',
          label: 'ACS',
          route: '/acs',
        },
        {
          icon: 'map',
          label: 'Território',
          route: '/territorio',
        },
      ],
    },
    {
      title: 'Gestão',
      items: [
        {
          icon: 'people',
          label: 'Usuários',
          route: '/usuarios',
        },
        {
          icon: 'description',
          label: 'Relatórios',
          route: '/relatorios',
        },
      ],
    },
    {
      title: 'Sistema',
      items: [
        {
          icon: 'settings',
          label: 'Configurações',
          route: '/configuracoes',
        },
      ],
    },
  ];
}
