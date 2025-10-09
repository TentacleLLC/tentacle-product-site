import { GoogleAnalyticsService } from './analytics/google-analytics.service';
import { CookieService } from './cookies/cookie.service';
import { PlatformInspectorService } from './platform/platform-inspector.service';
import { ZapierService } from './zapier/zapier.service';
import { SeoService } from './seo/seo.service';
import { IconService } from './icons/icon.service';

// Services are packaged in an array for easy importing in app module
const ServiceCollection = [
  CookieService,
  GoogleAnalyticsService,
  PlatformInspectorService,
  SeoService,
  ZapierService,
  IconService,
];

export {
  CookieService,
  GoogleAnalyticsService,
  PlatformInspectorService,
  SeoService,
  ZapierService,
  IconService,
  ServiceCollection,
};
