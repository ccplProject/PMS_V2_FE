import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { SharedModule } from '../../../shared/shared.module';
import { UserAuthInterceptor } from 'src/app/user-auth.interceptor';
import { ProjectYearComponent } from './project-year.component';
import { ProjectYearService } from './project-year.service';

const routes: Routes = [
  { path: '', component: ProjectYearComponent, data: { title: 'Close Year 1 / Start Year 2', status: false } }
];

@NgModule({
  declarations: [ProjectYearComponent],
  imports: [CommonModule, RouterModule.forChild(routes), SharedModule],
  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: UserAuthInterceptor,
    multi: true
  }, ProjectYearService]
})
export class ProjectYearModule { }
