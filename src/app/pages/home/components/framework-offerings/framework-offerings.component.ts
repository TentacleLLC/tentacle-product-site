import { Component, ElementRef, HostListener, NgZone, ViewChild } from '@angular/core';
import { AnimationItem } from 'lottie-web';
import { AnimationOptions } from 'ngx-lottie';
import { Router } from '@angular/router';

import { GoogleAnalyticsService } from 'src/app/services';
import { OfferingsContent } from './framework-offerings.content';
import { RouteList } from 'src/app/routes/RouteConfig';

@Component({
  selector: 'framework-offerings',
  templateUrl: './framework-offerings.component.html',
  styleUrls: ['./framework-offerings.component.scss'],
})
export class FrameworkOfferings {

  lottie: AnimationOptions = {
    path: '/assets/lottie/hero-animation.json',
  };

  animationItem: any;
  loadLottie = false;
  playStarted = false;
  played = false;
  content = OfferingsContent;
  frameworksDirectoryPath = RouteList.FRAMEWORKS_DIRECTORY.path;

  @ViewChild('frameworkAnimation') frameworkAnimation: ElementRef;
  @ViewChild('frameworkAnimationTrigger') frameworkAnimationTrigger: ElementRef;

  constructor(private ngZone: NgZone, public googleAnalyticsService : GoogleAnalyticsService, public router: Router) { }

  animationCreated(animationItem: AnimationItem): void {
    animationItem.loop = false;
    animationItem.autoplay = false;
    animationItem.goToAndStop(300, true);
    this.animationItem = animationItem;
    animationItem.addEventListener('complete', () => { 
      this.played = true;
      animationItem.goToAndPlay(350, true)
    });
  }

  @HostListener('window:scroll')
  checkScroll() {
    const scrollPosition = window.pageYOffset + window.innerHeight;
    if (this.frameworkAnimationTrigger.nativeElement.offsetTop < scrollPosition) {
      this.loadLottie = true;
    }
    if (this.frameworkAnimationTrigger.nativeElement.offsetTop + 500 < scrollPosition) {
      if (this.playStarted == false) {
        this.playStarted = true;
        setTimeout(() => {
          this.ngZone.runOutsideAngular(() => this.animationItem.goToAndPlay(1, true));
        }, 2000)
      }
    }
  }

  onClickSeeFeatures() {
    this.googleAnalyticsService.eventEmitter("home-events", "learn-more-about-frameworks-v1", "production-v2", 1);
  }

}
