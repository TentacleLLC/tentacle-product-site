import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FeaturesHeroContent } from './features-hero-content.component';
import { GoogleAnalyticsService } from '../../../../services';

describe('FeaturesHeroContent', () => {
  let component: FeaturesHeroContent;
  let fixture: ComponentFixture<FeaturesHeroContent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [FeaturesHeroContent],
      providers: [GoogleAnalyticsService]
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FeaturesHeroContent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
