import { Component, ElementRef, HostListener, NgZone, ViewChild } from '@angular/core';
import { AnimationItem } from 'lottie-web';
import { AnimationOptions } from 'ngx-lottie';

@Component({
  selector: 'projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent {

  lottie: AnimationOptions = {
    path: '/assets/lottie/projects-lottie.json',
  };
  animationItem: any;
  playStarted = false;
  played = false;

  @ViewChild('projectsAnimation') projectsAnimation: ElementRef;

  constructor(private ngZone: NgZone) { }

  animationCreated(animationItem: AnimationItem): void {
    animationItem.loop = false;
    animationItem.autoplay = false;
    this.animationItem = animationItem;
    animationItem.addEventListener('complete', () => { 
      this.played = true;
      this.projectsAnimation.nativeElement.classList.add('cursor-p');
    });
  }

  onClickReplayProjectsLottie() {
    if (this.played == false) {
      return
    }
    else {
      this.ngZone.runOutsideAngular(() => this.animationItem.goToAndPlay(1, true));
      this.projectsAnimation.nativeElement.classList.remove('cursor-p');
    }
  }

  @HostListener('window:scroll')
  checkScroll() {
      const scrollPosition = window.pageYOffset + window.innerHeight;
      if (this.projectsAnimation.nativeElement.offsetTop + 500 <  scrollPosition) {
        if (this.playStarted == false ) {
          this.playStarted = true;
          setTimeout(() => {
            this.ngZone.runOutsideAngular(() => this.animationItem.goToAndPlay(1, true));
          }, 1000)
          }
      }
  } 

}
