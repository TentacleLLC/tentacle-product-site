import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { ComponentsModule } from 'src/app/components/components.module';
import { AboutUsComponent } from './about-us.component';

@NgModule({
  declarations: [ AboutUsComponent ],
  imports: [CommonModule, ComponentsModule]
})
export class AboutUsModule {}