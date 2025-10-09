import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { LottieModule, LottieCacheModule } from 'ngx-lottie';
import player from 'lottie-web/build/player/lottie_svg';

import { GoogleAnalyticsService } from 'src/app/services';

import { FeaturesComponent } from './features.component';
import { CoreFunctionalities } from './components/core-functionalities/core-functionalities.component';
import { Connections } from './components/connections/connections.component';
import { ComponentsModule } from 'src/app/components/components.module';
import { FeaturesHeroContent } from './components/features-hero-content/features-hero-content.component';
import { RouterModule } from '@angular/router';
import { MessageService } from './message.service';
import { CollectionsComponent } from './components/collections/collections.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { FrameworksComponent } from './components/frameworks/frameworks.component';
import { QuestionsComponent } from './components/questions/questions.component';
import { DocumentsComponent } from './components/documents/documents.component';

export function playerFactory() {
  return player;
}

@NgModule({
  declarations: [
    FeaturesComponent,
    CoreFunctionalities,
    Connections,
    FeaturesHeroContent,
    CollectionsComponent,
    ProjectsComponent,
    FrameworksComponent,
    QuestionsComponent,
    DocumentsComponent,
  ],
  imports: [
    CommonModule,
    ComponentsModule,
    RouterModule,
    LottieModule.forRoot({ player: playerFactory }),
    LottieCacheModule.forRoot(),
  ],
  providers: [MessageService, GoogleAnalyticsService],
})
export class FeaturesModule {}
