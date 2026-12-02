import { Routes } from '@angular/router';
import { Home } from './core/home/home';
import { ConferenceList } from './core/conference-list/conference-list';

export const routes: Routes = [
    {path:'', redirectTo:'ho',pathMatch:"full"},
    {path:'home',component:Home},
    {path:'conferences',component:ConferenceList},

];