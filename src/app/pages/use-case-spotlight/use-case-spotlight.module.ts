import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

import { UseCaseSpotlightComponent } from './use-case-spotlight.component';

import { ComponentsModule } from '@components/components.module';

@NgModule({
  declarations: [UseCaseSpotlightComponent],
  imports: [
    CommonModule,
    ComponentsModule,
    RouterModule,
    MatIconModule,
  ]
})
export class UseCaseSpotlightModule { }
