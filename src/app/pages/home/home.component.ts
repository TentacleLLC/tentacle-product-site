import { Component, OnInit } from '@angular/core';

import {
  GoogleAnalyticsService,
  PlatformInspectorService,
  SeoService
} from '../../services';
import { RouteMetadata } from 'src/app/routes/RouteMetadata';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  isConsented: boolean;
  // showVideo: boolean;
  // aBVideoResult: any;
  isValidPlatform = false;
  lazy = false;

  constructor(
    public googleAnalyticsService: GoogleAnalyticsService,
    private platformInspector: PlatformInspectorService,
    private seoService: SeoService
  ) {
    this.isValidPlatform = this.platformInspector.PlatformBrowser();
  }

  ngOnInit(): void {
    this.seoService.setMetadata(RouteMetadata.HOME);
    // this.aBVideoResult = Math.random() >= 0.5;
    setTimeout(() => {
      this.lazy = true;
    }, 1200)
  }
}
