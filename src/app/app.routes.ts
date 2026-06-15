import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Users } from './users/users';

export const routes: Routes = [
    {
        path: '',
        component: Home,
    }, {
        path: 'about',
        component: About
    },
    {
        path: 'users',
        component: Users
    }
];
