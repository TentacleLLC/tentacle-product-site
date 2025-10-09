import { Component, ElementRef, HostListener, NgZone, ViewChild } from '@angular/core';
import { AnimationItem } from 'lottie-web';
import { AnimationOptions } from 'ngx-lottie';

@Component({
  selector: 'frameworks',
  templateUrl: './frameworks.component.html',
  styleUrls: ['./frameworks.component.scss']
})
export class FrameworksComponent {
  
  lottie: AnimationOptions = {
    path: '/assets/lottie/question-list-item-lottie.json',
  };
  animationItem: any;
  playStarted = false;
  played = false;

  @ViewChild('questionAnimation') questionAnimation: ElementRef;

  constructor(private ngZone: NgZone) { }

  animationCreated(animationItem: AnimationItem): void {
    animationItem.loop = false;
    animationItem.autoplay = false;
    this.animationItem = animationItem;
    animationItem.addEventListener('complete', () => { 
      this.played = true;
      this.questionAnimation.nativeElement.classList.add('cursor-p');
    });
  }

  onClickReplayQuestionLottie() {
    if (this.played == false) {
      return
    }
    else {
      this.ngZone.runOutsideAngular(() => this.animationItem.goToAndPlay(1, true));
      this.questionAnimation.nativeElement.classList.remove('cursor-p');
    }
  }

  @HostListener('window:scroll')
  checkScroll() {
      const scrollPosition = window.pageYOffset + window.innerHeight;
      if (this.questionAnimation.nativeElement.offsetTop + 500 <  scrollPosition) {
        if (this.playStarted == false ) {
          this.playStarted = true;
          setTimeout(() => {
            this.ngZone.runOutsideAngular(() => this.animationItem.goToAndPlay(1, true));
          }, 1000)
          }
      }
  } 

}
