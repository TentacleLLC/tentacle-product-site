import { Component, Input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GoogleAnalyticsService } from 'src/app/services';

@Component({
  selector: 'conversion-bar',
  templateUrl: './conversion-bar.component.html',
  styleUrls: ['./conversion-bar.component.scss']
})
export class ConversionBar {
  @Input() sectionTitle: string = 'Everything you need to unify your security program.';
  @Input() callToAction: string = 'Create Your Free Account';
  @Input() subtitle: string = 'Try it free. No card required. Instant setup.';

  constructor(public googleAnalyticsService : GoogleAnalyticsService, public route : ActivatedRoute, public router: Router) {   }

  onClickConversionBar() {
    var url = null

    this.route.url.subscribe((event) => {
     url = event[0].path
    });

    this.googleAnalyticsService.eventEmitter("conversion-bar", "conversion-bar-" + url + "-v1", "production-v2", 1);
    window.location.href = 'https://tentacle.io/sign-up';
  }

}
