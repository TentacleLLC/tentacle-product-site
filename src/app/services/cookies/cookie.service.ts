import { Injectable } from '@angular/core';
import CookieTypes from '../../constants/CookieTypes';

@Injectable()
export class CookieService {
  constructor() {}

  public deleteCookie(type: CookieTypes): void {
    if (this.isCookieStored(type)) {
      this.setCookie(type, 0);
    }
  }

  /** 
   * Returns boolean indicating whether supplied Cookie Type 
   * has been stored locally and set to true
   * */
  public isCookieStored(type: CookieTypes): boolean {
    return this.getCookie(type) === '1';
  }

  public setCookie(
    type: CookieTypes,
    expireDays: number,
    value: string = '1',
    path: string = ''
  ): void {
    const date: Date = new Date();
    date.setTime(date.getTime() + expireDays * 24 * 60 * 60 * 1000);
    const expires = `expires=${date.toUTCString()}`;
    const cookiePath = path ? `; path=${path}` : '';
    document.cookie = `${type}=${value}; ${expires}${cookiePath}; SameSite=Lax`;
  }

  private getCookie(type: CookieTypes): string {
    const cookieArray: Array<string> = document.cookie.split(';');
    const arrayLength: number = cookieArray.length;
    const cookieType = `${type}=`;
    let cookie: string;

    for (let i = 0; i < arrayLength; i += 1) {
      cookie = cookieArray[i].replace(/^\s+/g, '');
      if (cookie.indexOf(cookieType) === 0) {
        return cookie.substring(cookieType.length, cookie.length);
      }
    }
    return '';
  }
}
