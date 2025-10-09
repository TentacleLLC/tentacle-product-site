import { Component, ElementRef, HostListener, NgZone, ViewChild } from '@angular/core';
import { AnimationItem } from 'lottie-web';
import { AnimationOptions } from 'ngx-lottie';
import { GoogleAnalyticsService } from 'src/app/services/analytics/google-analytics.service';

@Component({
  selector: 'risk-hero-component',
  templateUrl: './risk-hero-content.component.html',
  styleUrls: ['./risk-hero-content.component.scss']
})
export class RiskHeroContent {
  heroTitle = 'Know Your Risk & Your 3rd Party\'s Risk';
  heroSubTitle = 'Tentacle\'s Standardized Assessments give you a Risk Rating.  Take them for your own organization or send them in a 3rd Party Assessment. Your Risk Ratings are available for you and anyone you connect with in Tentacle.'
  animationItem: any;
  played = false;

  options: AnimationOptions = {
    path: '/assets/lottie/risk-preview-animation.json',
  };
  
  @ViewChild('heroAnimation') heroAnimation: ElementRef;

  constructor(private ngZone: NgZone, public googleAnalyticsService : GoogleAnalyticsService) { }


  animationCreated(animationItem: AnimationItem): void {
    animationItem.loop = false;
    this.animationItem = animationItem;
    animationItem.addEventListener('complete', () => { 
      this.played = true;
      this.heroAnimation.nativeElement.classList.add('cursor-p');
    });
  }
  onClickHeroConversion() {
    this.googleAnalyticsService.eventEmitter("assessments-events", "assessments-hero-conversion-v2", "production-v2", 1);
    window.location.href = 'https://tentacle.io/sign-up';
  }

  onClickReplayHeroLottie() {
    if (this.played == false) {
      return
    }
    else {
      this.ngZone.runOutsideAngular(() => this.animationItem.goToAndPlay(1, true));
      this.heroAnimation.nativeElement.classList.remove('cursor-p');
    }
  }

}
