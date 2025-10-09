import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MarkdownModule } from 'ngx-markdown';
// import {NgPipesModule} from 'ngx-pipes';
import { ComponentsModule } from 'src/app/components/components.module';

import { PressListComponent } from '../press/list/press-list.component';
import { PressViewComponent } from '../press/view/press-view.component';

@NgModule({
  declarations: [
    PressViewComponent,
    PressListComponent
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
export class PressModule {}