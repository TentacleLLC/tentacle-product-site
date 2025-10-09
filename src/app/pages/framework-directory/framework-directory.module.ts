import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

import { FrameworkDirectoryComponent } from './framework-directory.component';
import { ComponentsModule } from 'src/app/components/components.module';


@NgModule({
  declarations: [FrameworkDirectoryComponent],
  imports: [CommonModule, ComponentsModule, MatIconModule, RouterModule]
})
export class FrameworkDirectoryModule { }
