import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { ComponentsModule } from 'src/app/components/components.module';
import { MarkdownModule } from 'ngx-markdown';

import { EmploymentComponent } from './employment.component';
import { JobViewerComponent } from './components/job-viewer/job-viewer.component';

@NgModule({
  declarations: [ EmploymentComponent, JobViewerComponent ],
  imports: [CommonModule, ComponentsModule, MarkdownModule.forChild()]
})
export class EmploymentModule {}
