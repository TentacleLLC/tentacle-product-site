import { NgModule } from '@angular/core';
import { PressViewComponent } from './press-view.component';
import { MarkdownModule } from 'ngx-markdown';
import { ComponentsModule } from 'src/app/components/components.module';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@NgModule({
    declarations: [PressViewComponent],
    imports: [
      CommonModule,
      ComponentsModule,
      MarkdownModule.forChild()
    ],
})
export class BlogViewModule {}