import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { GenericLandingPageComponent } from './generic-landing-page.component';
import { GoogleAnalyticsService, SeoService } from 'src/app/services';

describe('GenericLandingPageComponent', () => {
  let component: GenericLandingPageComponent;
  let fixture: ComponentFixture<GenericLandingPageComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [ RouterTestingModule ],
      declarations: [ GenericLandingPageComponent ],
      providers: [ GoogleAnalyticsService, SeoService ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GenericLandingPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
