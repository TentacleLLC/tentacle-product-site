import { Component, ElementRef, NgZone, OnInit, ViewChild } from '@angular/core';
import { AnimationItem } from 'lottie-web';
import { AnimationOptions } from 'ngx-lottie';

import {
  GoogleAnalyticsService,
  PlatformInspectorService,
  SeoService
} from '../../../../services';
import { RouteMetadata } from 'src/app/routes/RouteMetadata';
import { Router } from '@angular/router';

@Component({
  selector: 'app-generic-landing-page',
  templateUrl: './generic-landing-page.component.html',
  styleUrls: ['./generic-landing-page.component.scss']
})
export class GenericLandingPageComponent implements OnInit {
  @ViewChild('riskAnimation') riskAnimation: ElementRef;

  ABValue: any;
  animationItem: any;
  played = false;
  langingTitle = '';
  langingSubTitle = '';
  cmsPath = 'https://tentacle.io';

  lottie: AnimationOptions = {
    path: '/assets/lottie/risk-preview-animation.json',
  };

  constructor(
    public googleAnalyticsService: GoogleAnalyticsService,
    private seoService: SeoService,
    private router: Router,
    private ngZone: NgZone
  ) {}

  ngOnInit(): void {
    this.seoService.setMetadata(RouteMetadata.DEDICATED_LANDING);
    this.ABValue = Math.random() >= 0.5;
    if (this.ABValue) {
      this.ABValue = 'A';
      this.langingTitle = 'Your Risk Rating is Just the Start';
      this.langingSubTitle = 'Start with a Quick Assessment.  Get your Risk Rating.  Let Tentacle help you grow your Program. All for Free.';
    }
    else {
      this.ABValue = 'B';
      this.langingTitle = 'Take the First Step in Knowing your Risk';
      this.langingSubTitle = 'Don\'t wait to be told your Risk. Complete our Quick Assessment. No Security Consultants. No Cost.';
    }
  }

  onClickReplayRiskLottie() {
    if (this.played == false) {
      return
    }
    else {
      this.played = false;
      this.ngZone.runOutsideAngular(() => this.animationItem.goToAndPlay(1, true));
      this.riskAnimation.nativeElement.classList.remove('cursor-p');
    }
  }

  animationCreated(animationItem: AnimationItem): void {
    animationItem.loop = false;
    this.animationItem = animationItem;
    animationItem.addEventListener('complete', () => { 
      this.played = true;
      this.riskAnimation.nativeElement.classList.add('cursor-p');
    });
  }

  onClickLearnMore() {
    this.router.navigate(['/']);
    this.googleAnalyticsService.eventEmitter('landing-events', 'generic-landing-learn-more-message-' + this.ABValue, 'production-v2', 1);
  }

  onClickGetStarted() {
    window.location.href = `${this.cmsPath}/sign-up`;
    this.googleAnalyticsService.eventEmitter('landing-events', 'risk-landing-create-account-message-' + this.ABValue, 'production-v2', 1);
  }


}
