import { Component, ElementRef, HostListener, NgZone, OnInit, ViewChild } from '@angular/core';
import { AnimationItem } from 'lottie-web';
import { AnimationOptions } from 'ngx-lottie';

import { GoogleAnalyticsService } from 'src/app/services/analytics/google-analytics.service';

import Content from './home-hero.content.js';

@Component({
  selector: 'home-hero',
  templateUrl: './home-hero.component.html',
  styleUrls: ['./home-hero.component.scss'],
})
export class HomeHero implements OnInit {
  animationItem: any;
  heroContent = Content;
  heroTitle: string;
  aBResult: string;
  played = false;
  playStarted = false;
  options: AnimationOptions = {
    path: '/assets/lottie/home-hero-animation.json',
  };
  scrolledBottom: boolean = false;
  scrolledHalf: boolean = false;
  showAnimation = true;
  tabletSize = 768;

  @ViewChild('heroAnimation') heroAnimation: ElementRef;

  constructor(
    public googleAnalyticsService: GoogleAnalyticsService,
    private ngZone: NgZone
  ) {}

  ngOnInit(): void {
    this.heroTitle = this.getABTitle();
    this.aBResult = this.heroTitle.split(' ')
      .reduce((previousValue, currentValue) => previousValue + currentValue);
  }

  animationCreated(animationItem: AnimationItem): void {
    animationItem.loop = false;
    this.animationItem = animationItem;
    animationItem.addEventListener('complete', () => {
      this.played = true;
      this.heroAnimation.nativeElement.classList.add('cursor-p');
    });
  }

  private getABTitle(): string {
    const titles = this.heroContent.heroTitles;
    const numTitles = titles.length;
    const randomIndex = Math.floor(Math.random() * numTitles)
    return titles[randomIndex];
  }

  onClickReplayHeroLottie() {
    if (this.played == false) {
      return;
    } else {
      this.ngZone.runOutsideAngular(() => this.animationItem.goToAndPlay(1, true));
      this.heroAnimation.nativeElement.classList.remove('cursor-p');
    }
  }

  onClickDemo() {
    this.googleAnalyticsService.eventEmitter(
      'home-events',
      `hero-demo-click-v2-${this.aBResult}`,
      'production-v2',
      1
    );
  }

  onClickHeroConversion() {
    this.googleAnalyticsService.eventEmitter(
      'home-conversions',
      `hero-conversion-v2-${this.aBResult}`,
      'production-v2',
      1
    );
    window.location.href = 'https://tentacle.io/sign-up';
  }

  @HostListener('window:resize', ['$event'])
  onWindowResize(event): void {
    this.showAnimation = window.innerWidth > this.tabletSize;
  }

  @HostListener('window:scroll', ['$event'])
  onWindowScroll(event): void {
    var totalPageHeight = document.body.scrollHeight;
    var halfPageHeight = document.body.scrollHeight / 2;
    var scrollPoint = window.scrollY + window.innerHeight;

    if (scrollPoint >= halfPageHeight && this.scrolledHalf == false) {
      this.scrolledHalf = true;
      this.googleAnalyticsService.eventEmitter(
        'home-events',
        `hero-conversion-v2-${this.aBResult}`,
        'production-v2',
        1
      );
    }
    if (scrollPoint >= totalPageHeight && this.scrolledBottom == false) {
      this.scrolledBottom = true;
      this.googleAnalyticsService.eventEmitter(
        'home-events',
        `hero-conversion-v2-${this.aBResult}`,
        'production-v2',
        1
      );
    }
  }
}
