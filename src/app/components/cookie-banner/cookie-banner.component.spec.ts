import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { CookieService, PlatformInspectorService } from 'src/app/services';

import { CookieBanner } from './cookie-banner.component';

describe('CookieBanner', () => {
  let component: CookieBanner;
  let fixture: ComponentFixture<CookieBanner>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CookieBanner ],
      providers: [ CookieService, PlatformInspectorService ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CookieBanner);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
