import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { RouteMetadata } from 'src/app/routes/RouteMetadata';
import { IconNames } from 'src/assets/icons';
import { SeoService } from 'src/app/services';
import { GoogleAnalyticsService } from 'src/app/services';
import {
  FrameworkContentType,
  FrameworksContent,
} from '../framework-spotlight/framework-content';
import { FRAMEWORK_ROUTES } from 'src/app/routes/RouteConfig';

@Component({
  selector: 'app-framework-directory',
  templateUrl: './framework-directory.component.html',
  styleUrls: ['./framework-directory.component.scss'],
})
export class FrameworkDirectoryComponent implements OnInit {
  ctaContent: { buttonText: string; callout: string } = {
    buttonText: 'Get Started for Free',
    callout: 'Try it free. No card required. Instant setup.',
  };
  arrowIcon: string = IconNames.CIRCLE_ARROW;

  supportedFrameworks: FrameworkContentType[] = Object.values(FrameworksContent);

  constructor(
    private googleAnalyticsService: GoogleAnalyticsService,
    private router: Router,
    public route: ActivatedRoute,
    private seoService: SeoService,
  ) {}

  ngOnInit(): void {
    this.seoService.setMetadata(RouteMetadata.FRAMEWORKS.DIRECTORY);
  }

  getLinkPath(url: string ): string {
    return `./${url.split(FRAMEWORK_ROUTES.FRAMEWORKS_DIRECTORY.path)[1]}`;
  }

  onClickHeroConversion(): void {
    this.googleAnalyticsService.eventEmitter(
      'framework-events',
      'frameworks-directory-conversion-v2',
      'production-v2',
      1
    );
    window.location.href = 'https://tentacle.io/sign-up';
  }
  
  onCardButtonClick(frameworkName: string): void {
    this.googleAnalyticsService.eventEmitter(
      'framework-events',
      frameworkName,
      'production-v2',
      1
    );
  }
}
