import { Component, OnInit } from '@angular/core';

import { RouteMetadata } from 'src/app/routes/RouteMetadata';
import { SeoService } from 'src/app/services';

@Component({
  selector: 'app-terms',
  templateUrl: './terms.component.html',
  styleUrls: ['./terms.component.scss']
})
export class TermsComponent implements OnInit {

  constructor(public seoService : SeoService) { }

  ngOnInit(): void {
    this.seoService.setMetadata(RouteMetadata.TERMS);
  }

}
