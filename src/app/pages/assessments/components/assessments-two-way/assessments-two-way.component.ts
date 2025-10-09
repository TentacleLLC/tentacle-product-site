import { Component, ElementRef, HostListener, NgZone, ViewChild } from '@angular/core';
import { AnimationItem } from 'lottie-web';
import { AnimationOptions } from 'ngx-lottie';
import { TwoWayContent } from './assessments-two-way.content'

@Component({
  selector: 'assessments-two-way',
  templateUrl: './assessments-two-way.component.html',
  styleUrls: ['./assessments-two-way.component.scss']
})
export class AssessmentsTwoWayComponent {

  @ViewChild('twoWayAnimation') twoWayAnimation: ElementRef;
  @ViewChild('assessorAnimation') assessorAnimation: ElementRef;
  @ViewChild('assessedAnimation') assessedAnimation: ElementRef;

  assessorLottie: AnimationOptions = {
    path: '/assets/lottie/glasses-animation.json',
  };
  assessedLottie: AnimationOptions = {
    path: '/assets/lottie/pen-animation.json',
  };

  sectionTitle = TwoWayContent.sectionTitle;
  sectionDescription = TwoWayContent.sectionDescription;
  assessorTitle = TwoWayContent.assessorTitle;
  assessedTitle = TwoWayContent.assessedTitle;
  assessorPoints = TwoWayContent.assessorPoints;
  assessedPoints = TwoWayContent.assessedPoints;

  assessorAnimationItem: any;
  assessedAnimationItem: any;
  playStarted = false;
  played = false;

  constructor(private ngZone: NgZone) { }

  assessorAnimationCreated(animationItem: AnimationItem): void {
    animationItem.loop = false;
    animationItem.autoplay = false;
    this.assessorAnimationItem = animationItem;
    animationItem.addEventListener('complete', () => { 
      this.played = true;
      this.assessorAnimation.nativeElement.classList.add('cursor-p');
    });
  }

  assessedAnimationCreated(animationItem: AnimationItem): void {
    animationItem.loop = false;
    animationItem.autoplay = false;
    this.assessedAnimationItem = animationItem;
    animationItem.addEventListener('complete', () => { 
      this.played = true;
      this.assessedAnimation.nativeElement.classList.add('cursor-p');
    });
  }

  onClickReplayTwoWayLottie() {
    if (this.played == false) {
      return
    }
    else {
      this.ngZone.runOutsideAngular(() => this.assessorAnimationItem.goToAndPlay(1, true));
      this.assessorAnimation.nativeElement.classList.remove('cursor-p');
      this.ngZone.runOutsideAngular(() => this.assessedAnimationItem.goToAndPlay(1, true));
      this.assessedAnimation.nativeElement.classList.remove('cursor-p');
    }
  }

  @HostListener('window:scroll')
  checkScroll() {
      const scrollPosition = window.pageYOffset + window.innerHeight;
      if (this.twoWayAnimation.nativeElement.offsetTop + 500 <  scrollPosition) {
        if (this.playStarted == false ) {
          this.playStarted = true;
          setTimeout(() => {
            this.ngZone.runOutsideAngular(() => this.assessorAnimationItem.goToAndPlay(1, true));
          }, 500)
          setTimeout(() => {
            this.ngZone.runOutsideAngular(() => this.assessedAnimationItem.goToAndPlay(1, true));
          }, 5000)
          }
      }
  } 

}
