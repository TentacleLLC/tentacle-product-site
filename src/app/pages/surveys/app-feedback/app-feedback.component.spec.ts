import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { SeoService, CookieService, GoogleAnalyticsService } from 'src/app/services';

import { AppFeedbackComponent } from './app-feedback.component';

describe('AppFeedbackComponent', () => {
  let component: AppFeedbackComponent;
  let fixture: ComponentFixture<AppFeedbackComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [ HttpClientTestingModule, RouterTestingModule ],
      providers: [ SeoService, CookieService, GoogleAnalyticsService ],
      declarations: [ AppFeedbackComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AppFeedbackComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
