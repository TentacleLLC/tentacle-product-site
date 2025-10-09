import { Component, HostListener, OnInit } from '@angular/core';
import { GoogleAnalyticsService, PlatformInspectorService, SeoService } from 'src/app/services';
import { RouteMetadata } from 'src/app/routes/RouteMetadata';

import { InfoSecQuestions, AppQuestions } from './frequently-asked.content';

@Component({
  selector: 'app-frequently-asked',
  templateUrl: './frequently-asked.component.html',
  styleUrls: ['./frequently-asked.component.scss']
})
export class FrequentlyAskedComponent implements OnInit {

  FrequentlyAskedAppQuestions = AppQuestions;
  FrequentlyAskedInfoSecQuestions = InfoSecQuestions;
  FilteredAppQuestions: any;
  FilteredInfoSecQuestions: any;
  cmsPath = 'https://tentacle.io';
  referredByCMS = false;
  questionFilter: string = 'Everything';
  scrolledHalf = false;
  scrolledBottom = false;

  constructor(
    private platformInspector: PlatformInspectorService,
    public seoService: SeoService,
    public googleAnalyticsService: GoogleAnalyticsService,
  ) {
    if (this.platformInspector.PlatformBrowser()) {
      this.referredByCMS =
      document.referrer.length > 0 && document.referrer.includes(this.cmsPath);
    }
  }

  ngOnInit(): void {
    this.seoService.setMetadata(RouteMetadata.FREQUENTLY_ASKED);
    this.FilteredAppQuestions = this.FrequentlyAskedAppQuestions;
    this.FilteredInfoSecQuestions = this.FrequentlyAskedInfoSecQuestions;

    if (this.referredByCMS == true) {
      this.googleAnalyticsService.eventEmitter(
        'support-events',
        'frequently-asked-cms-referral-v2',
        'production-v2',
        1
      );
    }
  }

  ngAfterViewInit() {
    setTimeout(() => window.scroll(0, 0), 500);
  }

  filterQuestions(f) {
    this.questionFilter = f;

    if (f === 'Everything') {
      this.FilteredAppQuestions = this.FrequentlyAskedAppQuestions;
      this.FilteredInfoSecQuestions = this.FrequentlyAskedInfoSecQuestions
    }
    else {
      this.FilteredAppQuestions = this.FrequentlyAskedAppQuestions.filter(q=>q.tags.includes(f));
      this.FilteredInfoSecQuestions = this.FrequentlyAskedInfoSecQuestions.filter(q=>q.tags.includes(f));
    }
    this.googleAnalyticsService.eventEmitter(
      'support-events',
      'frequently-asked-filter-selected-' + f + '-v2' ,
      'production-v2',
      1
    );
  }

  @HostListener('window:scroll', ['$event'])
  onWindowScroll(event) {
    const totalPageHeight = document.body.scrollHeight;
    const halfPageHeight = totalPageHeight / 2;
    const scrollPoint = window.scrollY + window.innerHeight;

    if (this.questionFilter === 'Everything') {
      if (scrollPoint >= halfPageHeight && this.scrolledHalf == false) {
        this.scrolledHalf = true;
        this.googleAnalyticsService.eventEmitter(
          'support-events',
          'frequently-asked-scrolled-to-half-v2',
          'production-v2',
          1
        );
      }
      if (scrollPoint >= totalPageHeight && this.scrolledBottom == false) {
        this.scrolledBottom = true;
        this.googleAnalyticsService.eventEmitter(
          'support-events',
          'frequently-asked-scrolled-to-bottom-v2',
          'production-v2',
          1
        );
      }

    }

  }

}
