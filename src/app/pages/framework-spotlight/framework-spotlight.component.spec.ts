import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { FrameworkSpotlightComponent } from './framework-spotlight.component';
import { GoogleAnalyticsService, SeoService } from '../../services';

describe('FrameworkSpotlightComponent', () => {
  let component: FrameworkSpotlightComponent;
  let fixture: ComponentFixture<FrameworkSpotlightComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [FrameworkSpotlightComponent],
      imports: [RouterTestingModule.withRoutes([ {path: 'frameworks/iso27001', component: FrameworkSpotlightComponent}])],
      providers: [GoogleAnalyticsService, SeoService],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FrameworkSpotlightComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });
});
