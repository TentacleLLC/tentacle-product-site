import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { LottieModule, LottieCacheModule } from 'ngx-lottie';
import player from 'lottie-web/build/player/lottie_svg';

import { GenericLandingPageComponent } from './pages/generic-landing-page/generic-landing-page.component';
import { ComponentsModule } from 'src/app/components/components.module';

export function playerFactory() {
  return player;
}

@NgModule({
  declarations: [GenericLandingPageComponent],
  imports: [
    CommonModule,
    ComponentsModule,
    LottieModule.forRoot({ player: playerFactory }),
    LottieCacheModule.forRoot(),
  ],
  providers: [],
})
export class LandingModule {}
