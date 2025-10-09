import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';

import { GoogleAnalyticsService, PlatformInspectorService } from '@services/index';
import { DesktopNavRoutes, RouteList, MobileNavRoutes } from '@routes/RouteConfig';
import { IconNames } from '@constants/index';

@Component({
  selector: 'navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
})
export class Navbar {
  homePath = '';
  cmsPath = 'https://tentacle.io';
  logoIcon = IconNames.STANDARD_LOGO;
  chevronDown = IconNames.CHEVRON_DOWN;
  chevronUp = IconNames.CHEVRON_UP;
  desktopRoutes = DesktopNavRoutes;
  mobileRoutes = MobileNavRoutes;
  showGetStartedLink = false;
  showMobileNav = false;
  referredByCMS = false;
  showDesktopNavLinks = true;
  mobileMenuBreakpoint = 992;
  openMobileDropdowns = [];
  copy = {
    getStarted: 'Get Started',
    signIn: 'Sign In',
  };

  private navEndEvents;
  private navigationSubscription: Subscription;

  constructor(
    private router: Router,
    public googleAnalyticsService: GoogleAnalyticsService,
    private platformInspector: PlatformInspectorService
  ) {
    if (this.platformInspector.PlatformBrowser()) {
      this.referredByCMS =
        document.referrer.length > 0 && document.referrer.includes(this.cmsPath);
      this.createNavigationSubscriptions(router);
    }
  }

  toggleMobileNav(): void {
    this.showMobileNav = !this.showMobileNav;
    this.showMobileNav
      ? (document.body.style.overflow = 'hidden')
      : (document.body.style.overflow = 'auto');
  }

  onClickGetStarted(): void {
    this.googleAnalyticsService.eventEmitter(
      'nav-bar-events',
      'sign-up-button-v1',
      'production-v2',
      1
    );
    window.location.href = `${this.cmsPath}/sign-up`;
    window.scrollTo(0, 0);
    this.showMobileNav = false;
  }

  onClickSignIn(): void {
    this.googleAnalyticsService.eventEmitter(
      'nav-bar-events',
      'sign-in-button-v1',
      'production-v2',
      1
    );
    window.location.href = this.cmsPath;
    window.scrollTo(0, 0);
    this.showMobileNav = false;
  }

  isMobileDropdownOpen(dropdownIndex: string): boolean {
    return this.openMobileDropdowns.includes(dropdownIndex);
  }

  toggleMobileDropdown(dropdownIndex: string): void {
    if (this.openMobileDropdowns.indexOf(dropdownIndex) === -1) {
      this.openMobileDropdowns.push(dropdownIndex);
    } else {
      this.openMobileDropdowns = this.openMobileDropdowns.filter(
        (index) => index !== dropdownIndex
      );
    }
  }

  /**
   * This method checks the current route to determine whether
   * the get started button should show in the navbar
   */
  private createNavigationSubscriptions(router: Router): void {
    this.navEndEvents = router.events.pipe(
      filter((event) => event instanceof NavigationEnd)
    );

    this.navigationSubscription = this.navEndEvents.subscribe((event) => {
      const currentRoute = event.url.slice(1);
      this.showGetStartedLink = currentRoute === this.homePath ? false : true;
      this.setNavbarState(currentRoute);
    });
  }

  private setNavbarState(currentRoute): void {
    var showLinks = true;
    
    if (this.referredByCMS || currentRoute.includes('landing')) {
      showLinks = false;
    }

    this.showDesktopNavLinks = showLinks;
  }
}
