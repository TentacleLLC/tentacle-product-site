import { Component, OnInit } from '@angular/core';
import { RouteMetadata } from 'src/app/routes/RouteMetadata';
import { SeoService } from 'src/app/services';

@Component({
  selector: 'app-privacy',
  templateUrl: './privacy.component.html',
  styleUrls: ['./privacy.component.scss']
})
export class PrivacyComponent implements OnInit {

  constructor(public seoService : SeoService) { }

  ngOnInit(): void {
    this.seoService.setMetadata(RouteMetadata.PRIVACY);
  }

}
