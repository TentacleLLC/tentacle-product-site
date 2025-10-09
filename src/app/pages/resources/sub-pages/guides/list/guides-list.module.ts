import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { GuidesListComponent } from './guides-list.component';
import { ComponentsModule } from 'src/app/components/components.module';

@NgModule({
    declarations: [GuidesListComponent],
    imports: [
      CommonModule,
      ComponentsModule,
    ],
})
export class GuidesListModule {}