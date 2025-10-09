import { GoogleAnalyticsService } from './google-analytics.service';

describe('Google Analytics Service', () => {
  it('should create an instance', () => {
    const directive = new GoogleAnalyticsService();
    expect(directive).toBeTruthy();
  });
});
