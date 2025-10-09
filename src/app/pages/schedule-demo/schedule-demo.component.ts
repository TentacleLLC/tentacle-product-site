import { DOCUMENT } from '@angular/common';
import { Component, Inject, OnInit, OnDestroy, Renderer2 } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';

import { GoogleAnalyticsService, SeoService } from 'src/app/services';
import { IconNames } from 'src/assets/icons';
import { RouteMetadata } from 'src/app/routes/RouteMetadata';

@Component({
  selector: 'app-schedule-demo',
  templateUrl: './schedule-demo.component.html',
  styleUrls: ['./schedule-demo.component.scss']
})
export class ScheduleDemoComponent implements OnInit, OnDestroy {
  checkmarkIcon: string = IconNames.CHECKMARK_CIRCLE;
  hasScheduledMeeting = false;
  routeSubscription: Subscription;

  constructor(
    @Inject(DOCUMENT) private document: Document,
    public googleAnalyticsService: GoogleAnalyticsService,
    private renderer: Renderer2,
    private route: ActivatedRoute,
    private seoService: SeoService,
  ) { }

  ngOnInit(): void {
    this.loadHubspotScript();
    this.seoService.setMetadata(RouteMetadata.SCHEDULE_DEMO);

    this.routeSubscription = this.route.queryParams.subscribe((params) => {
      const schedulingStatus = params['status'];
      this.hasScheduledMeeting = schedulingStatus && schedulingStatus === 'confirmed';
    });
  }

  ngOnDestroy(): void {
    if (this.routeSubscription) this.routeSubscription.unsubscribe();
  }

  public onConversionClick(): void {
    this.googleAnalyticsService.eventEmitter(
      'schedule-demo',
      'scheduler-conversion',
      'production-v2',
      1
    );
    window.location.href = 'https://tentacle.io/sign-up';
  }

  private loadHubspotScript(): void {
    const hubspotScript = 'https://static.hsappstatic.net/MeetingsEmbed/ex/MeetingsEmbedCode.js';
    const script = this.renderer.createElement('script');
    script.type = 'text/javascript';
    script.src = hubspotScript;
    this.renderer.appendChild(this.document.body, script);
  }
}
