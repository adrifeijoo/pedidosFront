import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Login } from './auth/login/login';
import { User } from './auth/user/user';
import { Customer } from './customer/customer';
import { Order } from './order/order';

export const routes: Routes = [
    {path: '', component:Home},
    {path: 'home', component:Home},
    {path: 'user', component:User},
    {path: 'customer', component:Customer},
    {path: 'order', component:Order},
    {path: 'login', component:Login},
];
