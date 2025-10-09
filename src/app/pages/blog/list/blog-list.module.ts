import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { BlogListComponent } from './blog-list.component';
import { ComponentsModule } from 'src/app/components/components.module';

@NgModule({
    declarations: [BlogListComponent],
    imports: [
      CommonModule,
      ComponentsModule,
    ],
})
export class BlogListModule {}