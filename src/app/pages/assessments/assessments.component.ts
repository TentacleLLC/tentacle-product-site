import { Component, OnInit, HostListener } from '@angular/core';
import { RouteMetadata } from 'src/app/routes/RouteMetadata';
import { GoogleAnalyticsService, SeoService } from 'src/app/services';

@Component({
  selector: 'app-assessments',
  templateUrl: './assessments.component.html',
  styleUrls: ['./assessments.component.scss']
})
export class AssessmentsComponent implements OnInit {

  scrolledBottom: boolean = false;
  scrolledHalf: boolean = false;
  infoStripText: string = 'Define Assessment Requirements by Category, Severity, and other criteria from the following Frameworks:';

  constructor(
    public seoService: SeoService,
    public googleAnalyticsService: GoogleAnalyticsService,
  ) {}

  ngOnInit(): void {
    this.seoService.setMetadata(RouteMetadata.ASSESSMENTS);
  }

  @HostListener('window:scroll', ['$event'])
  onWindowScroll(event) {
    const totalPageHeight = document.body.scrollHeight;
    const halfPageHeight = totalPageHeight / 2;
    const scrollPoint = window.scrollY + window.innerHeight;

    if (scrollPoint >= halfPageHeight && this.scrolledHalf == false) {
      this.scrolledHalf = true;
      this.googleAnalyticsService.eventEmitter(
        'assessments-events',
        'assessments-scrolled-to-half-v1',
        'production-v2',
        1
      );
    }
    if (scrollPoint >= totalPageHeight && this.scrolledBottom == false) {
      this.scrolledBottom = true;
      this.googleAnalyticsService.eventEmitter(
        'assessments-events',
        'assessments-scrolled-to-bottom-v1',
        'production-v2',
        1
      );
    }
  }

}
