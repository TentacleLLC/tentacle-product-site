import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { GoogleAnalyticsService } from 'src/app/services';
import { Router } from '@angular/router';

@Component({
  selector: 'collections',
  templateUrl: './collections.component.html',
  styleUrls: ['./collections.component.scss']
})
export class CollectionsComponent {

  showCardOne: boolean = true;
  showCardTwo: boolean = false;
  showCardThree: boolean = false;
  playStarted: boolean = false;
  playing: boolean = false;
  played = false;

  @ViewChild('collectionsAnimation') collectionsAnimation: ElementRef;

  constructor(
    public googleAnalyticsService: GoogleAnalyticsService,
    public router: Router
  ) { }

  onClickStartWithCollections() {
    this.googleAnalyticsService.eventEmitter(
      'features-events',
      'get-started-with-collections-btn-v1.0',
      'production-v2',
      1
    );
    window.location.href = 'https://tentacle.io/sign-up';
    window.scrollTo(0, 0);
  }

  onClickReplayCardAnimation() {
    if (this.playing) {
      return
    }
    else {
      this.collectionsAnimation.nativeElement.classList.remove('cursor-p');
      this.playing = true;
      this.showCardOne = true;
      this.showCardTwo = false;
      this.showCardThree = false;
      setTimeout(() => {
        this.showCardOne = false;
        this.showCardTwo = true;
      }, 6000)
      setTimeout(() => {
        this.showCardTwo = false;
        this.showCardThree = true;
        this.collectionsAnimation.nativeElement.classList.add('cursor-p');
        this.playing = false;
      }, 12000)
    }
  }

  @HostListener('window:scroll')
  checkScroll() {
    const scrollPosition = window.pageYOffset + window.innerHeight;
    if (this.collectionsAnimation.nativeElement.offsetTop + 500 < scrollPosition) {
      if (!this.playing && !this.played) {
        this.playing = true;
        this.played = true;
        this.showCardOne = true;
        this.showCardTwo = false;
        this.showCardThree = false;
        setTimeout(() => {
          this.showCardOne = false;
          this.showCardTwo = true;
        }, 4000)
        setTimeout(() => {
          this.showCardTwo = false;
          this.showCardThree = true;
          this.collectionsAnimation.nativeElement.classList.add('cursor-p');
          this.playing = false;
        }, 8000)
      }
    }
  }
}
