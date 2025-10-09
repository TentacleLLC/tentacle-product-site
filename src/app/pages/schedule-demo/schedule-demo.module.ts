import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScheduleDemoComponent } from './schedule-demo.component';
import { ComponentsModule } from 'src/app/components/components.module';
import { MatIconModule } from '@angular/material/icon';


@NgModule({
  declarations: [ScheduleDemoComponent],
  imports: [
    CommonModule,
    ComponentsModule,
    MatIconModule
  ]
})
export class ScheduleDemoModule { }
