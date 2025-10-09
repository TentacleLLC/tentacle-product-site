import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { GoogleAnalyticsService, PlatformInspectorService, SeoService } from 'src/app/services';

import { FrequentlyAskedComponent } from './frequently-asked.component';

describe('FrequentlyAskedComponent', () => {
  let component: FrequentlyAskedComponent;
  let fixture: ComponentFixture<FrequentlyAskedComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FrequentlyAskedComponent ],
      providers: [ PlatformInspectorService, SeoService, GoogleAnalyticsService ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FrequentlyAskedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
