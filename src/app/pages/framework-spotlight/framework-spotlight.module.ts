import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FrameworkSpotlightComponent } from './framework-spotlight.component';
import { ComponentsModule } from 'src/app/components/components.module';
import { LottieModule, LottieCacheModule } from 'ngx-lottie';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import player from 'lottie-web/build/player/lottie_svg';

function playerFactory() {
  return player;
}

@NgModule({
  declarations: [FrameworkSpotlightComponent],
  imports: [
    CommonModule,
    ComponentsModule,
    LottieModule.forRoot({ player: playerFactory }),
    LottieCacheModule.forRoot(),
    MatIconModule,
    RouterModule,
  ],
})
export class FrameworkSpotlightModule {}
