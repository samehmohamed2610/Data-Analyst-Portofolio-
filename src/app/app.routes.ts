import { Routes } from '@angular/router';
import { MainComponent } from '../app/Component/main.component/main.component';
import { ProjectDetailComponent } from './Component/project-detail.component/project-detail.component';

export const routes: Routes = [
  {
    path: '',
    component: MainComponent
  },
  { path: 'project/:id', component: ProjectDetailComponent },
];
