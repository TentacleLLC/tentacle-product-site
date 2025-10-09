import { Component, ElementRef, HostListener, NgZone, ViewChild } from '@angular/core';
import { GoogleAnalyticsService } from 'src/app/services/index.js';
import { AnimationItem } from 'lottie-web';
import { AnimationOptions } from 'ngx-lottie';


@Component({
  selector: 'assessments-how-it-works',
  templateUrl: './assessments-how-it-works.component.html',
  styleUrls: ['./assessments-how-it-works.component.scss']
})
export class AssessmentsHowItWorksComponent {

  @ViewChild('HIWAnimation') HIWAnimation: ElementRef;
  @ViewChild('connectAnimation') connectAnimation: ElementRef;
  @ViewChild('checklistAnimation') checklistAnimation: ElementRef;
  @ViewChild('assessAnimation') assessAnimation: ElementRef;

  lottieConnect: AnimationOptions = {
    path: '/assets/lottie/mini-connection.json',
  };
  lottieConfig: AnimationOptions = {
    path: '/assets/lottie/mini-config.json',
  };
  lottieAssess: AnimationOptions = {
    path: '/assets/lottie/mini-assess.json',
  };
  animationOneItem: any;
  animationTwoItem: any;
  animationThreeItem: any;
  playStarted = false;
  played = false;

  constructor(public googleAnalyticsService: GoogleAnalyticsService, private ngZone: NgZone) { }

  animationOneCreated(animationItem: AnimationItem): void {
    animationItem.loop = false;
    animationItem.autoplay = false;
    animationItem.goToAndStop(40, true)
    this.animationOneItem = animationItem;
    animationItem.addEventListener('complete', () => {
      this.played = true;
      this.connectAnimation.nativeElement.classList.add('cursor-p');
    });
  }
  animationTwoCreated(animationItem: AnimationItem): void {
    animationItem.loop = false;
    animationItem.autoplay = false;
    this.animationTwoItem = animationItem;
    animationItem.addEventListener('complete', () => {
      this.played = true;
      this.checklistAnimation.nativeElement.classList.add('cursor-p');
    });
  }
  animationThreeCreated(animationItem: AnimationItem): void {
    animationItem.loop = false;
    animationItem.autoplay = false;
    this.animationThreeItem = animationItem;
    animationItem.addEventListener('complete', () => {
      this.played = true;
      this.assessAnimation.nativeElement.classList.add('cursor-p');
    });
  }

  onClickReplayConnectLottie() {
    this.ngZone.runOutsideAngular(() => this.animationOneItem.goToAndPlay(1, true));
    this.connectAnimation.nativeElement.classList.remove('cursor-p');
  }

  onClickReplayCriteriaLottie() {
    this.ngZone.runOutsideAngular(() => this.animationTwoItem.goToAndPlay(1, true));
    this.connectAnimation.nativeElement.classList.remove('cursor-p');
  }

  onClickReplayAssessLottie() {
    this.ngZone.runOutsideAngular(() => this.animationThreeItem.goToAndPlay(1, true));
    this.connectAnimation.nativeElement.classList.remove('cursor-p');
  }

  @HostListener('window:scroll')
  checkScroll() {
    const scrollPosition = window.pageYOffset + window.innerHeight;
    if (this.HIWAnimation.nativeElement.offsetTop + 500 < scrollPosition) {
      if (this.playStarted === false) {
        this.playStarted = true;
        setTimeout(() => {
          this.ngZone.runOutsideAngular(() => this.animationOneItem.goToAndPlay(1, true));
        }, 2000)
        setTimeout(() => {
          this.ngZone.runOutsideAngular(() => this.animationTwoItem.goToAndPlay(1, true));
        }, 3800)
        setTimeout(() => {
          this.ngZone.runOutsideAngular(() => this.animationThreeItem.goToAndPlay(1, true));
        }, 5500)
      }
    }
  }

}
