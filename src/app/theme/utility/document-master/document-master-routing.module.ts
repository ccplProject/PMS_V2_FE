import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import { DocumentMasterComponent } from './document-master.component';

const routes: Routes = [
  {
    path: '',
    component: DocumentMasterComponent,
    data: {
      title: 'Role Priority',
      icon: 'icon-home',
      caption: 'lorem ipsum dolor sit amet, consectetur adipisicing elit',
      status: true
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DocumentMasterRoutingModule { }
