import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MemberRoutingModule } from './member-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { TaskModule } from '../shared/task/task.module';


@NgModule({
  declarations: [
    DashboardComponent
  ],
  imports: [
    CommonModule,
    MemberRoutingModule,
    TaskModule
  ]
})
export class MemberModule { }
