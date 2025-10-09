import { Injectable } from '@angular/core';

import { environment } from 'src/environments/environment';

declare let gtag: Function;

@Injectable()
export class GoogleAnalyticsService {
  constructor() {}

  /**
   * If app is a production build, this method creates our event emitter to send our data
   * to Google Analytics. If dev or stage build, this just logs the data in the console.
   * @param eventCategory
   * @param eventAction
   * @param eventLabel
   * @param eventValue
   */
  public eventEmitter(
    eventCategory: string,
    eventAction: string,
    eventLabel: string = null,
    eventValue: number = null
  ): void {
    const analyticsEvent = {
      eventCategory: eventCategory,
      eventLabel: eventLabel,
      eventValue: eventValue
    };
    if (environment.production) gtag('event', eventAction, analyticsEvent);
    else console.log('analytics event', eventAction, analyticsEvent);
  }
}