import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UseCaseSpotlightComponent } from './use-case-spotlight.component';
import { GoogleAnalyticsService } from '@services/index';

describe('UseCaseSpotlightComponent', () => {
  let component: UseCaseSpotlightComponent;
  let fixture: ComponentFixture<UseCaseSpotlightComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UseCaseSpotlightComponent ],
      providers: [GoogleAnalyticsService],
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UseCaseSpotlightComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
