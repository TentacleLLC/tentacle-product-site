import { Component } from '@angular/core';

import { CookieTypes } from 'src/app/constants';
import { CookieService, PlatformInspectorService } from '../../services';

@Component({
  selector: 'cookie-banner',
  templateUrl: './cookie-banner.component.html',
  styleUrls: ['./cookie-banner.component.scss'],
})
export class CookieBanner {
  isValidPlatform = false;
  isConsented = false;

  constructor(
    private cookieService: CookieService,
    private platformInspectorService: PlatformInspectorService
  ) {
    this.isValidPlatform = this.platformInspectorService.PlatformBrowser();

    if (this.isValidPlatform) {
      this.isConsented = this.cookieService.isCookieStored(CookieTypes.CONSENT);
    }
  }

  acknowledgeUserConsent() {
    const cookieDuration = 1000;
    this.cookieService.setCookie(CookieTypes.CONSENT, cookieDuration);
    this.isConsented = true;
  }
}
