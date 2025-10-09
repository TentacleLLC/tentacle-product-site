import { Component, ElementRef, HostListener, NgZone, ViewChild } from '@angular/core';
import { AnimationItem } from 'lottie-web';
import { AnimationOptions } from 'ngx-lottie';

@Component({
  selector: 'assessments-formal',
  templateUrl: './assessments-formal.component.html',
  styleUrls: ['./assessments-formal.component.scss']
})
export class AssessmentsFormalComponent {

  lottie: AnimationOptions = {
    path: '/assets/lottie/assessment-criteria.json',
  };
  animationItem: any;
  playStarted = false;
  played = false;

  @ViewChild('formalAnimation') formalAnimation: ElementRef;

  constructor(private ngZone: NgZone) { }

  animationCreated(animationItem: AnimationItem): void {
    animationItem.loop = false;
    animationItem.autoplay = false;
    this.animationItem = animationItem;
    animationItem.addEventListener('complete', () => { 
      this.played = true;
      this.formalAnimation.nativeElement.classList.add('cursor-p');
    });
  }

  onClickReplayFormalLottie() {
    if (this.played == false) {
      return
    }
    else {
      this.ngZone.runOutsideAngular(() => this.animationItem.goToAndPlay(1, true));
      this.formalAnimation.nativeElement.classList.remove('cursor-p');
    }
  }

}
