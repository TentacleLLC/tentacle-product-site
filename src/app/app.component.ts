import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

import { IconService, PlatformInspectorService, SeoService } from './services';
import { Subscription } from 'rxjs';
import { RouteMetadata } from './routes/RouteMetadata';
import { environment } from '../environments/environment';

declare var gtag;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, OnDestroy {
  isValidPlatform = false;
  toggleNav = false;
  navEndEvents;
  navigationSubscription: Subscription;

  constructor(
    router: Router,
    private platformInspectorService: PlatformInspectorService,
    private seoService: SeoService,
    private iconService: IconService
  ) {
    this.isValidPlatform = this.platformInspectorService.PlatformBrowser();

    if (this.isValidPlatform) {
      this.iconService.registerIcons();

      if (environment.production) {
        this.addGTAG();
        this.createNavigationSubscriptions(router);
      }
    }
  }

  ngOnInit() {
    this.seoService.setMetadata(RouteMetadata.INITIAL_DATA);
  }

  ngOnDestroy() {
    if (this.navigationSubscription) {
      this.navigationSubscription.unsubscribe();
    }
  }

  onActivate(event) {
    window.scroll(0,0);
  }

  public toggleMenu(): void {
    this.toggleNav = !this.toggleNav;
  }

  public onClickMenuItem(): void {
    this.toggleNav = false;
  }

  private addGTAG(): void {
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=UA-171765675-1';
    document.head.prepend(script);
  }

  private createNavigationSubscriptions(router: Router) {
    this.navEndEvents = router.events.pipe(
      filter((event) => event instanceof NavigationEnd)
    );

    this.navigationSubscription = this.navEndEvents.subscribe((event: NavigationEnd) => {
      gtag('config', 'UA-171765675-1', {
        page_path: event.urlAfterRedirects
      });
    });
  }
}
