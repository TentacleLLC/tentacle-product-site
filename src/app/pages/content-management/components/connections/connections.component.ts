import { Component, ElementRef, HostListener, NgZone, ViewChild } from '@angular/core';
import { AnimationItem } from 'lottie-web';
import { AnimationOptions } from 'ngx-lottie';

import { ConnectionsContent } from './connections.content.js';

@Component({
  selector: 'connections',
  templateUrl: './connections.component.html',
  styleUrls: ['./connections.component.scss']
})
export class Connections {
  contentCards = ConnectionsContent.contentCards;
  sectionTitle = ConnectionsContent.sectionTitle;
  animationItem: any;
  played = false;

  @ViewChild('animationDiv') animationDiv: ElementRef;

  constructor(private ngZone: NgZone) { }

  options: AnimationOptions = {
    path: '/assets/lottie/connections-animation.json',
  };

  public animationCreated(animationItem: AnimationItem): void {
    animationItem.loop = false;
    this.animationItem = animationItem;
  }

  @HostListener('window:scroll')
  checkScroll() {
      const scrollPosition = window.pageYOffset + window.innerHeight;
      if (this.animationDiv.nativeElement.offsetTop + 500 <  scrollPosition) {
        if (this.played == false ) {
          this.played = true;
          setTimeout(() => {
            this.ngZone.runOutsideAngular(() => this.animationItem.goToAndPlay(1, true));
          }, 1000)
          }
      }
  } 
}
