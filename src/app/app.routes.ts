import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Layout } from './layout/layout';
import { Dashboard } from './pages/dashboard/dashboard';
import { Users } from './pages/users/users';
import { Profile } from './pages/profile/profile';
import { Contact } from './pages/contact/contact';

export const routes: Routes = [

    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: Login },
    {
        path: 'app', component: Layout,
        children: [
            { path: 'dashboard', component: Dashboard },
            { path: 'users', component: Users },
            {path:'profile', component:Profile},
            {path:'contact', component:Contact},
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' }

        ]
    },
    { path: '**', redirectTo: 'login' }

];
