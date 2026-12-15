import { Routes } from '@angular/router';
import { ClientComponent } from './client-component/client-component';
import { ClientEdit } from './client-edit/client-edit';
import { EchantillonComponent } from './echantillon-component/echantillon-component';
import {EchantillonEdit} from './echantillon-edit/echantillon-edit';
import { TypeAnalyseComponent } from './type-analyse-component/type-analyse-component';
import { TypeAnalyseEdit } from './type-analyse-edit/type-analyse-edit';
import { RealiserComponent } from './realiser-component/realiser-component';
import { RealiserEdit } from './realiser-edit/realiser-edit';
import { ClientCreate } from './client-component/client-create/client-create';
import { EchantillonCreatee } from './echantillon-create/echantillon-create';
import { TypeAnalyseCreate } from './type-analyse-create/type-analyse-create';
import { RealiserCreatee } from './realiser-create/realiser-create';
import { Dashboard } from './dashboard/dashboard';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'client', component: ClientComponent },
  { path: 'client/edit/:id', component: ClientEdit },
  { path: 'echantillon', component: EchantillonComponent },
  { path: 'echantillon/edit/:id', component: EchantillonEdit },
  { path: 'type-analyse', component: TypeAnalyseComponent },
  { path: 'type-analyse/edit/:id', component: TypeAnalyseEdit },
  { path: 'realiser', component: RealiserComponent },
  { path: 'client/create', component: ClientCreate },
  { path: 'realiser/edit/:id', component: RealiserEdit },
  { path: 'echantillon/create', component: EchantillonCreatee },
  { path: 'type-analyse/create', component: TypeAnalyseCreate },
  { path: 'realiser/create', component: RealiserCreatee },
];
