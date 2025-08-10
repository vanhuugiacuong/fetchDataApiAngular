import { Routes } from '@angular/router';

export const routes: Routes = [
   {
    path:'home',
    loadComponent: () => import("./components/homepage/homepage.component").then(m => m.HomepageComponent),
  },
  {
    path:'detail/:id',
    loadComponent: () => import("./components/detailpage/detailpage.component").then(m => m.DetailpageComponent),
  },
  // Add other routes as needed
];
