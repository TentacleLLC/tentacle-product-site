import { Component, OnInit } from '@angular/core';
import { SeoService } from 'src/app/services';

import { RouteMetadata } from 'src/app/routes/RouteMetadata';

@Component({
  selector: 'app-video',
  templateUrl: './video.component.html',
  styleUrls: ['./video.component.scss']
})
export class VideoComponent implements OnInit {

  constructor(
    private seoService: SeoService,
  ) { }

  ngOnInit(): void {
    this.seoService.setMetadata(RouteMetadata.VIDEO);
  }

}
