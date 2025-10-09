import { Injectable } from '@angular/core';
import {
  HttpClient,
  HttpHeaders,
} from '@angular/common/http';

@Injectable()
export class ZapierService {
  postUrl = 'https://hooks.zapier.com/hooks/catch/7976241/ojrbs6n';
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded',
    }),
  };

  constructor(private httpClient: HttpClient) {}

  /** Example method from home component */
  // private sendSignupData(): void {
  //   const signupData: SignupData = {
  //     email: this.emailValue,
  //     abtest: this.aBtestValue,
  //   };

  //   this.zapierPostSubscription = this.zapierService
  //     .addSignup(signupData)
  //     .subscribe();

  //   if (this.isConsented) {
  //     this.cookieService.setCookie(CookieTypes.EMAIL, 24);
  //   }
  // }
}
