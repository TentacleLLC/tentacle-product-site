import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { LottieModule, LottieCacheModule } from 'ngx-lottie';
import player from 'lottie-web/build/player/lottie_svg';
import { RouterModule } from '@angular/router';
import { ComponentsModule } from 'src/app/components/components.module';

import { RiskComponent } from './risk.component';
import { RiskHeroContent } from './components/risk-hero-content/risk-hero-content.component';
import { RiskAssessmentsComponent } from './components/risk-assessments/risk-assessments.component';
import { RiskRatingsComponent } from './components/risk-ratings/risk-ratings.component';
import { RiskPillarsComponent } from './components/risk-pillars/risk-pillars.component';

export function playerFactory() {
  return player;
}

@NgModule({
  declarations: [
    RiskComponent,
    RiskHeroContent,
    RiskAssessmentsComponent,
    RiskRatingsComponent,
    RiskPillarsComponent,
  ],
  imports: [
    CommonModule,
    ComponentsModule,
    RouterModule,
    LottieModule.forRoot({ player: playerFactory }),
    LottieCacheModule.forRoot(),
  ],
  providers: [],
})
export class RiskModule {}
