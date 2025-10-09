import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RecaptchaModule } from 'ng-recaptcha';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';

import { ConversionBar } from './conversion-bar/conversion-bar.component';
import { Navbar } from './navbar/navbar.component';
import { PageFooter } from './page-footer/page-footer.component';
import { CookieBanner } from './cookie-banner/cookie-banner.component';
import { ContentCardComponent } from './content-card/content-card.component';
import { TentacleButtonComponent } from './tentacle-button/tentacle-button.component';
import { FrameworksInfoStrip } from './frameworks-info-strip/frameworks-info-strip.component';
import { HeroBannerComponent } from './hero-banner/hero-banner.component';
import { ContactWidgetComponent } from './contact-widget/contact-widget.component';
import { TestimonialStrip } from './testimonial-strip/testimonial-strip.component';

const TentacleComponents = [
  Navbar,
  ConversionBar,
  PageFooter,
  CookieBanner,
  ContentCardComponent,
  TentacleButtonComponent,
  HeroBannerComponent,
  ContactWidgetComponent,
  FrameworksInfoStrip,
  TestimonialStrip,
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    MatIconModule,
    MatMenuModule,
    RecaptchaModule,
    RouterModule,
  ],
  declarations: [...TentacleComponents],
  exports: [...TentacleComponents],
})
export class ComponentsModule {}
