import {
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  OnInit,
  NgZone,
  ViewChild,
  AfterViewInit
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { AnimationItem } from 'lottie-web';
import { AnimationOptions } from 'ngx-lottie';

import {
  FrameworksContent,
  FrameworkContentType,
  FrameworkHeroBackgrounds,
} from './framework-content';
import { SeoService } from 'src/app/services';
import { FRAMEWORK_ROUTES } from '@routes/FrameworkRoutes';
import { GoogleAnalyticsService } from 'src/app/services';
import { IconNames } from 'src/assets/icons';

@Component({
  selector: 'app-framework-spotlight',
  templateUrl: './framework-spotlight.component.html',
  styleUrls: ['./framework-spotlight.component.scss'],
})
export class FrameworkSpotlightComponent implements AfterViewInit, OnInit, OnDestroy {
  frameworkContent: FrameworkContentType;
  frameworkName: string;
  routeSubscription: Subscription;

  testimonialContent: { quote: string; author: string } = {
    quote: `Tentacle is solving a core problem in our industry – capturing and communicating
    information about security posture. Rather than spending countless hours filling out and emailing custom spreadsheets,
    Tentacle is revolutionizing how security assessments are performed.
    Tentacle is doing for information security what the common application did for college admissions.`,
    author: '- Peter Troost | Managing Director - PSG Equity',
  };

  ctaContent: { buttonText: string; callout: string } = {
    buttonText: 'Get Started for Free',
    callout: 'Try it free. No card required. Instant setup.',
  };

  conversionBarTitle: string =
    'Build & assess your security program against major security frameworks for free.';

  animationItem: any;
  playedLottie = false;
  options: AnimationOptions = {
    path: '/assets/lottie/risk-preview-animation.json',
  };

  frameworkVideoPoster = 'https://tentacle-static-hosting.s3.us-east-2.amazonaws.com/images/framework-poster.png';

  syncIcon = IconNames.SYNC;
  awardIcon = IconNames.AWARD;
  checkmarkIcon = IconNames.CHECKMARK_CIRCLE;
  videoElement;

  @ViewChild('riskLottie') riskLottie: ElementRef;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private ngZone: NgZone,
    private seoService: SeoService,
    public googleAnalyticsService: GoogleAnalyticsService
  ) {}

  ngOnInit(): void {
    this.routeSubscription = this.route.params.subscribe((params) => {
      this.frameworkName = params['id']?.split('-')[0];
      const frameworkEntries = Object.keys(FrameworksContent);

      if (frameworkEntries.includes(this.frameworkName)) {
        this.frameworkContent = FrameworksContent[this.frameworkName];
        this.seoService.setMetadata(this.frameworkContent.metadata);
      } else {
        this.router.navigate([FRAMEWORK_ROUTES.NIST.path]);
      }
    });
  }

  ngAfterViewInit(): void {
    // Resolves issue where video wouldn't autoplay despite muted attribute on element
    this.videoElement = document.querySelector("video");
    this.videoElement.muted = true;
  }

  ngOnDestroy(): void {
    if (this.routeSubscription) this.routeSubscription.unsubscribe();
  }

  // Enables risk lottie to start when it's been scrolled into view
  @HostListener('window:scroll')
  checkScroll(): void {
    const scrollPosition = window.pageYOffset + window.innerHeight;
    if (this.riskLottie.nativeElement.offsetTop + 600 < scrollPosition) {
      if (!this.playedLottie) {
        setTimeout(() => {
          this.ngZone.runOutsideAngular(() => this.animationItem.goToAndPlay(1, true));
        }, 750);
      }
    }
  }

  getHeroClass(): string {
    let backgroundImgClass = '';
    if (this.frameworkContent.heroBackground === FrameworkHeroBackgrounds.GOLD) {
      backgroundImgClass = 'background-gold';
    }
    if (this.frameworkContent.heroBackground === FrameworkHeroBackgrounds.BLUE) {
      backgroundImgClass = 'background-blue';
    }
    if (this.frameworkContent.heroBackground === FrameworkHeroBackgrounds.ORANGE) {
      backgroundImgClass = 'background-orange';
    }
    return `framework-hero-wrapper ${backgroundImgClass}`;
  }

  onAnimationCreated(animationItem: AnimationItem): void {
    animationItem.loop = false;
    animationItem.autoplay = false;
    this.animationItem = animationItem;
    animationItem.addEventListener('complete', () => {
      this.playedLottie = true;
      this.riskLottie.nativeElement.classList.add('cursor-p');
    });
  }

  onClickHeroConversion(): void {
    const conversionName = `framework-${this.frameworkName}-hero-conversion-v2`;
    this.googleAnalyticsService.eventEmitter(
      'framework-events',
      conversionName,
      'production-v2',
      1
    );
    window.location.href = 'https://tentacle.io/sign-up';
  }

  replayLottie(): void {
    if (this.playedLottie) {
      this.ngZone.runOutsideAngular(() => this.animationItem.goToAndPlay(1, true));
      this.riskLottie.nativeElement.classList.remove('cursor-p');
    }
  }
}
