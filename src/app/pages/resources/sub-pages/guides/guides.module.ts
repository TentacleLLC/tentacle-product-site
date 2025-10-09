import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MarkdownModule } from 'ngx-markdown';
// import {NgPipesModule} from 'ngx-pipes';
import { ComponentsModule } from 'src/app/components/components.module';

import { GuidesListComponent } from '../guides/list/guides-list.component';
import { GuidesViewComponent } from '../guides/view/guides-view.component';

@NgModule({
  declarations: [
    GuidesViewComponent,
    GuidesListComponent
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
export class GuidesModule {}