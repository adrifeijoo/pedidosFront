import { Component, OnInit } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { Menubar } from 'primeng/menubar';
import { Menus } from '../services/menus';

@Component({
  selector: 'app-header',
  imports: [Menubar],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
  items: MenuItem[] = [];
  perfil: number = 1;

  constructor(private serv: Menus){}

  ngOnInit() {
    this.serv.list()
    .subscribe({
      next:(result)=>{this.items=result}
    })
    // this.items = [
    //   {
    //     label: 'Home',
    //     icon: 'pi pi-home',
    //     routerLink: '/'
    //   },
    //   {
    //     label: 'Usuarios',
    //     icon: 'pi pi-user',
    //     routerLink: '/user'
    //   },
    //   {
    //     label: 'Pedidos',
    //     icon: 'pi pi-box',
    //     items: [
    //       {
    //         label:  'Listado',
    //         icon: 'pi pi-bolt',
    //         routerLink: '/order'
    //       },
    //       {
    //         label: 'Solicitar',
    //         icon: 'pi pi-server',
    //         routerLink: '/order'
    //       },
    //       {
    //         label: 'Rutas',
    //         icon: 'pi pi-pencil',
    //         routerLink: '/order'
    //       }
    //     ]
    //   },
    //   {
    //     label: 'Clientes',
    //     icon: 'pi pi-users',
    //     routerLink: '/customer'
    //   },
    //   {
    //     label: 'Logout',
    //     icon: 'pi pi-lock',
    //     routerLink: '/login'
    //   }
    // ]
  }
}
