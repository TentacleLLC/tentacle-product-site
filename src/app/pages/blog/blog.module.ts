import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MarkdownModule } from 'ngx-markdown';
// import {NgPipesModule} from 'ngx-pipes';
import { ComponentsModule } from 'src/app/components/components.module';

import { BlogListComponent } from '../blog/list/blog-list.component';
import { BlogViewComponent } from '../blog/view/blog-view.component';

@NgModule({
  declarations: [
    BlogListComponent,
    BlogViewComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    MarkdownModule.forRoot(),
    // NgPipesModule,
    ComponentsModule
  ],
})
export class BlogModule {}