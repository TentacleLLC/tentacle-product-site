import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { LottieModule, LottieCacheModule } from 'ngx-lottie';
import player from 'lottie-web/build/player/lottie_svg';

import { ComponentsModule } from 'src/app/components/components.module';
import { RouterModule } from '@angular/router';
import { AssessmentsHeroContent } from './components/assessments-hero-content/assessments-hero-content.component';
import { AssessmentsComponent } from './assessments.component';
import { AssessmentsHowItWorksComponent } from './components/assessments-how-it-works/assessments-how-it-works.component';
import { AssessmentsTwoWayComponent } from './components/assessments-two-way/assessments-two-way.component';
import { AssessmentsFormalComponent } from './components/assessments-formal/assessments-formal.component';
import { AssessmentsPassiveComponent } from './components/assessments-passive/assessments-passive.component';

export function playerFactory() {
  return player;
}

@NgModule({
  declarations: [
    AssessmentsComponent,
    AssessmentsHeroContent,
    AssessmentsHowItWorksComponent,
    AssessmentsTwoWayComponent,
    AssessmentsFormalComponent,
    AssessmentsPassiveComponent,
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
export class AssessmentsModule {}
