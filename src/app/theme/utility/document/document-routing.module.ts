import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DocumentComponent } from './document/document.component';

const routes: Routes = [
{  path: '',
      component: DocumentComponent,
      data: {
        title: 'Document ',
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
export class DocumentRoutingModule { }
