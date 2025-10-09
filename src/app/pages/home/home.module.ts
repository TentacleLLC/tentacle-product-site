import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { LottieModule, LottieCacheModule } from 'ngx-lottie';
import player from 'lottie-web/build/player/lottie_svg';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

import { ComponentsModule } from 'src/app/components/components.module';
import { HomeComponent } from './home.component';
import { HomeHero } from './components/home-hero/home-hero.component';
import { ConnectionsOverview } from './components/connections-overview/connections-overview.component';
import { FindSolution } from './components/find-solution/find-solution.component';
import { FrameworkOfferings } from './components/framework-offerings/framework-offerings.component';
import { ParticleGenerator } from './components/particle-generator/particle-generator.component';

export function playerFactory() {
  return player;
}

@NgModule({
  declarations: [
    HomeComponent,
    HomeHero,
    ConnectionsOverview,
    FindSolution,
    FrameworkOfferings,
    ParticleGenerator,
  ],
  imports: [
    CommonModule,
    RouterModule,
    ComponentsModule,
    LottieModule.forRoot({ player: playerFactory }),
    LottieCacheModule.forRoot(),
    MatIconModule,
  ],
})
export class HomeModule {}
