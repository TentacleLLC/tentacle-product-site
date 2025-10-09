import { NgModule } from '@angular/core';
import { GuidesViewComponent } from './guides-view.component';
import { MarkdownModule } from 'ngx-markdown';
import { ComponentsModule } from 'src/app/components/components.module';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@NgModule({
    declarations: [GuidesViewComponent],
    imports: [
      CommonModule,
    //   RouterModule.forChild([
    //     { path: '', component: BlogViewComponent},
    //     { path: ':id', component: BlogViewComponent, pathMatch: 'full'}
    //   ]),
      ComponentsModule,
      MarkdownModule.forChild()
    ],
})
export class BlogViewModule {}