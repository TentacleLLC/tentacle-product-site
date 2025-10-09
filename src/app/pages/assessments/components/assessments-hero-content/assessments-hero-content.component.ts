import { Component, ElementRef, HostListener, NgZone, ViewChild } from '@angular/core';
import { AnimationItem } from 'lottie-web';
import { AnimationOptions } from 'ngx-lottie';
import { GoogleAnalyticsService } from 'src/app/services/analytics/google-analytics.service';

@Component({
  selector: 'assessments-hero',
  templateUrl: './assessments-hero-content.component.html',
  styleUrls: ['./assessments-hero-content.component.scss']
})
export class AssessmentsHeroContent {
  heroTitle = 'Streamline Third Party Risk Assessments';
  heroSubTitle = 'With evolving security requirements, assessing your partners’ security posture should not be a one-time event. Stay up-to-date, in real-time, with ongoing visibility into your partners’ information security program to ensure they meet your InfoSec standards.'
  animationItem: any;
  playStarted = false;
  played = false;

  options: AnimationOptions = {
    path: '/assets/lottie/assessment-animation.json',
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
