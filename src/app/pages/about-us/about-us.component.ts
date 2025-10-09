import { Component } from '@angular/core';
import { GoogleAnalyticsService } from 'src/app/services';
import { AboutUsContent } from './about-us.content';

@Component({
  selector: 'app-about-us',
  templateUrl: './about-us.component.html',
  styleUrls: ['./about-us.component.scss']
})
export class AboutUsComponent {
  aboutUsData = AboutUsContent;
  selectedProfile: any;
  profileSelected = false;

  constructor(
    private googleAnalyticsService: GoogleAnalyticsService
  ) { }

  onSelectProfile(profileData): void {
    this.selectedProfile = profileData;
    this.profileSelected = true;
    this.googleAnalyticsService.eventEmitter(
      'about-us-events',
      'employee-bio-click-' + profileData.category + '-v1',
      'production-v2',
      1
    );
  }

  onCloseProfile(): void {
    this.selectedProfile = null;
    this.profileSelected = false;
  }

}
