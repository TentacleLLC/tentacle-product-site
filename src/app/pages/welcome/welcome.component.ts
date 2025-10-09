import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';

import { SeoService, CookieService } from 'src/app/services';
import { CookieTypes } from 'src/app/constants';
import { RouteMetadata } from 'src/app/routes/RouteMetadata';

@Component({
  selector: 'app-welcome',
  templateUrl: './welcome.component.html',
  styleUrls: ['./welcome.component.scss']
})
export class WelcomeComponent implements OnInit {
  firstName: string;
  lastName: string;
  addressOne: string;
  addressTwo: string = '';
  city: string;
  state: string;
  postalCode: string;
  tShirtSize: string;
  companyName: string;

  formValid: boolean;

  formSubmitted: boolean = false;
  formPreviouslySubmitted: boolean = false;

  constructor(
    private httpClient: HttpClient,
    private activatedRoute: ActivatedRoute,
    private seoService: SeoService,
    private cookieService: CookieService
  ) {}

  ngOnInit(): void {
    this.companyName = this.activatedRoute.snapshot.queryParamMap.get('name');
    this.seoService.setMetadata(RouteMetadata.WELCOME);
    this.formPreviouslySubmitted = this.cookieService.isCookieStored(CookieTypes.WELCOME);
  }

  postContactData() {
    const contactData = new FormData();

    contactData.append('companyName', this.companyName);
    contactData.append('shipTo', this.firstName + ' ' + this.lastName);
    contactData.append(
      'shipToAddress',
      this.addressOne +
        ' ' +
        this.addressTwo +
        ', ' +
        this.city +
        ', ' +
        this.state +
        ', ' +
        this.postalCode
    );
    contactData.append('tShirtSize', this.tShirtSize);

    return this.httpClient
      .post('https://hooks.zapier.com/hooks/catch/7976241/oncurpl', contactData)
      .subscribe((data) => {
        this.formSubmitted = true;
        this.cookieService.setCookie(CookieTypes.WELCOME, 30);
      });
  }
}
