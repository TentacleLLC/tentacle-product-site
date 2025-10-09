import { Component, ElementRef, HostListener, NgZone, ViewChild } from '@angular/core';
import { AnimationItem } from 'lottie-web';
import { AnimationOptions } from 'ngx-lottie';

@Component({
  selector: 'documents',
  templateUrl: './documents.component.html',
  styleUrls: ['./documents.component.scss']
})
export class DocumentsComponent {

  lottie: AnimationOptions = {
    path: '/assets/lottie/file-upload-animation.json',
  };
  animationItem: any;
  playStarted = false;
  played = false;

  @ViewChild('documentsAnimation') documentsAnimation: ElementRef;

  constructor(private ngZone: NgZone) { }

  ngOnInit(): void {
  }

  animationCreated(animationItem: AnimationItem): void {
    animationItem.loop = false;
    animationItem.autoplay = false;
    this.animationItem = animationItem;
    animationItem.addEventListener('complete', () => { 
      this.played = true;
      this.documentsAnimation.nativeElement.classList.add('cursor-p');
    });
  }

  onClickReplayProjectsLottie() {
    if (this.played == false) {
      return
    }
    else {
      this.ngZone.runOutsideAngular(() => this.animationItem.goToAndPlay(1, true));
      this.documentsAnimation.nativeElement.classList.remove('cursor-p');
    }
  }

  @HostListener('window:scroll')
  checkScroll() {
      const scrollPosition = window.pageYOffset + window.innerHeight;
      if (this.documentsAnimation.nativeElement.offsetTop + 500 <  scrollPosition) {
        if (this.playStarted == false ) {
          this.playStarted = true;
          setTimeout(() => {
            this.ngZone.runOutsideAngular(() => this.animationItem.goToAndPlay(1, true));
          }, 1000)
          }
      }
  } 

}
