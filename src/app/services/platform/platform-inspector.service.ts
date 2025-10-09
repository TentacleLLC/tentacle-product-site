import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable()
export class PlatformInspectorService {
  constructor(@Inject(PLATFORM_ID) private platformId) {}

  /** Returns boolean indicating whether app is running in browser  */
  public PlatformBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }
}
