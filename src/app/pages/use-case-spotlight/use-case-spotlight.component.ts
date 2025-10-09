import { Component, OnDestroy, AfterViewInit, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';

import { UseCasesContent, UseCaseContentType, UseCasePathMap } from './use-case-content';
import { SeoService } from '@services/index';
import { GoogleAnalyticsService } from '@services/index';
import { USECASES_ROUTES } from '@routes/UseCaseRoutes';

@Component({
  selector: 'app-use-case-spotlight',
  templateUrl: './use-case-spotlight.component.html',
  styleUrls: ['./use-case-spotlight.component.scss'],
})
export class UseCaseSpotlightComponent implements AfterViewInit, OnInit, OnDestroy {
  useCaseContent: UseCaseContentType;
  currentUseCasePath: string;
  currentUseCaseTitle: string;
  routeSubscription: Subscription;
  useCasePathMap = UseCasePathMap;
  videoElement;
  getStartedLabel = 'Get Started';
  demoLabel = 'Schedule a Demo';
  infoStripText = '3000+ Indexed Questions and Growing';
  quoteHeader = 'Trusted By InfoSec Leaders';
  testimonials = [
    {
      quote: `"Tentacle is solving a core problem in our industry – capturing and communicating
      information about security posture. Rather than spending countless hours filling out and emailing custom spreadsheets,
      Tentacle is revolutionizing how security assessments are performed. Tentacle is doing for information security what the common application did for college admissions."`,
      authorDetails: {
        name: 'Peter Troost',
        role: 'Managing Director',
        company: 'PSG Equity',
      },
      logo: '../../../assets/logos/testimonials/psg.png',
    },
    {
      quote: `"Tentacle allows us to manage and model an approach that I believe to be a more thorough,
      transparent, and accurate reflection of our posture. I believe Tentacle is playing a role in strengthening our Information Security posture and as a result, we are
      committed to continuing to take advantage of the tools Tentacle has to offer."`,
      authorDetails: {
        name: 'David Rode',
        role: 'CEO',
        company: 'Blue Mountain',
      },
      logo: '../../../assets/logos/testimonials/blue-mountain.png',
    },
  ];

  constructor(
    public googleAnalyticsService: GoogleAnalyticsService,
    private route: ActivatedRoute,
    private router: Router,
    private seoService: SeoService
  ) {}

  ngOnInit(): void {
    this.routeSubscription = this.route.params.subscribe((params) => {
      this.currentUseCasePath = 'use-cases/' + params['id'];
      this.currentUseCaseTitle = this.useCasePathMap[this.currentUseCasePath];
      const useCaseEntries = Object.keys(UseCasesContent);

      if (useCaseEntries.includes(this.currentUseCaseTitle)) {
        this.useCaseContent = UseCasesContent[this.currentUseCaseTitle];
        this.seoService.setMetadata(this.useCaseContent.metadata);
      } else {
        this.router.navigate([USECASES_ROUTES.BUILD_MANAGE.path]);
      }
    });
  }

  ngAfterViewInit(): void {
    // Resolves issue where video wouldn't autoplay despite muted attribute on element
    this.videoElement = document.querySelector("video");
    if (this.videoElement) this.videoElement.muted = true;
  }

  ngOnDestroy(): void {
    if (this.routeSubscription) this.routeSubscription.unsubscribe();
  }

  checkIsVideo(fileUrl): boolean {
    return fileUrl.slice(-3) === 'mov';
  }

  onClickHeroConversion() {
    this.googleAnalyticsService.eventEmitter(
      'home-conversions',
      'hero-conversion-v2',
      'production-v2',
      1
    );
    window.location.href = 'https://tentacle.io/sign-up';
  }
}
