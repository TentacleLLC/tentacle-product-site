import { Component, OnInit } from '@angular/core';
import { RouteMetadata } from 'src/app/routes/RouteMetadata';
import { SeoService } from 'src/app/services';

@Component({
  selector: 'app-cookies',
  templateUrl: './cookies.component.html',
  styleUrls: ['./cookies.component.scss']
})
export class CookiesComponent implements OnInit {

  constructor(public seoService : SeoService) { }

  ngOnInit(): void {
    this.seoService.setMetadata(RouteMetadata.COOKIES);
  }

}
