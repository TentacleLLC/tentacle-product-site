import { Component, ElementRef, NgZone, ViewChild } from '@angular/core';
import { AnimationItem } from 'lottie-web';
import { AnimationOptions } from 'ngx-lottie';
import { GoogleAnalyticsService } from 'src/app/services/analytics/google-analytics.service';

@Component({
  selector: 'features-hero-content',
  templateUrl: './features-hero-content.component.html',
  styleUrls: ['./features-hero-content.component.scss'],
})
export class FeaturesHeroContent {
  heroTitle = 'Responses and documentation organized.';
  heroSubTitle = 'A single source of truth. Write it once, edit as needed.';
  animationItem: any;
  playStarted = false;
  played = false;

  options: AnimationOptions = {
    path: '/assets/lottie/features-hero-animation.json'
  };

  @ViewChild('heroAnimation') heroAnimation: ElementRef;

  constructor(
    private ngZone: NgZone,
    private googleAnalyticsService: GoogleAnalyticsService
  ) {}

  animationCreated(animationItem: AnimationItem): void {
    animationItem.loop = false;
    this.animationItem = animationItem;
    animationItem.addEventListener('complete', () => {
      this.played = true;
      this.heroAnimation.nativeElement.classList.add('cursor-p');
    });
  }

  onClickHeroConversion() {
    this.googleAnalyticsService.eventEmitter(
      'features-events',
      'features-hero-conversion-v2',
      'production-v2',
      1
    );
    window.location.href = 'https://tentacle.io/sign-up';
  }

  onClickReplayHeroLottie() {
    if (this.played == false) {
      return;
    } else {
      this.ngZone.runOutsideAngular(() => this.animationItem.goToAndPlay(1, true));
      this.heroAnimation.nativeElement.classList.remove('cursor-p');
    }
  }
}
