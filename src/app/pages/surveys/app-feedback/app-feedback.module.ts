import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LottieModule, LottieCacheModule } from 'ngx-lottie';
import player from 'lottie-web/build/player/lottie_svg';

import { AppFeedbackComponent } from './app-feedback.component';
import { RadioButtonComponent } from './components/radio-button/radio-button.component';

export function playerFactory() {
  return player;
}

@NgModule({
  declarations: [RadioButtonComponent, AppFeedbackComponent],
  imports: [
    CommonModule,
    FormsModule,
    LottieModule.forRoot({ player: playerFactory }),
    LottieCacheModule.forRoot(),
  ],
})
export class AppFeedbackModule {}
