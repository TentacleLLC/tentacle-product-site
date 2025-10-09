import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { PressListComponent } from './press-list.component';
import { ComponentsModule } from 'src/app/components/components.module';

@NgModule({
    declarations: [PressListComponent],
    imports: [
      CommonModule,
      ComponentsModule,
    ],
})
export class BlogListModule {}