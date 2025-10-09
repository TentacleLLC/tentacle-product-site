import {
  Component,
  ElementRef,
  HostListener,
  OnInit,
  ViewChild
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { GoogleAnalyticsService } from 'src/app/services';
import { RouteMetadata } from 'src/app/routes/RouteMetadata';
import { SeoService } from 'src/app/services';

@Component({
  selector: 'app-features',
  templateUrl: './features.component.html',
  styleUrls: ['./features.component.scss']
})
export class FeaturesComponent implements OnInit {
  constructor(
    private router: Router,
    public googleAnalyticsService: GoogleAnalyticsService,
    public seoService: SeoService,
    public route: ActivatedRoute
  ) {}

  scrolledBottom: boolean = false;
  scrolledHalf: boolean = false;
  infoStripText: string = '3000+ Indexed Questions and Growing';

  ngOnInit(): void {
    this.seoService.setMetadata(RouteMetadata.CONTENT_MANAGEMENT);
  }

  @HostListener('window:scroll', ['$event'])
  onWindowScroll(event) {
    const totalPageHeight = document.body.scrollHeight;
    const halfPageHeight = totalPageHeight / 2;
    const scrollPoint = window.scrollY + window.innerHeight;

    if (scrollPoint >= halfPageHeight && this.scrolledHalf == false) {
      this.scrolledHalf = true;
      this.googleAnalyticsService.eventEmitter(
        'features-events',
        'features-scrolled-to-half-v1',
        'production-v2',
        1
      );
    }
    if (scrollPoint >= totalPageHeight && this.scrolledBottom == false) {
      this.scrolledBottom = true;
      this.googleAnalyticsService.eventEmitter(
        'features-events',
        'features-scrolled-to-bottom-v1',
        'production-v2',
        1
      );
    }
  }
}
