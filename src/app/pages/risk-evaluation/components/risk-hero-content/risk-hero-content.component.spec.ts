import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { GoogleAnalyticsService } from 'src/app/services';

import { RiskHeroContent } from './risk-hero-content.component';

describe('RiskHeroContent', () => {
  let component: RiskHeroContent;
  let fixture: ComponentFixture<RiskHeroContent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [RiskHeroContent],
      providers: [GoogleAnalyticsService]
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RiskHeroContent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
