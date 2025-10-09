import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AssessmentsHowItWorksComponent } from './assessments-how-it-works.component';
import { GoogleAnalyticsService } from 'src/app/services';

describe('AssessmentsHowItWorksComponent', () => {
  let component: AssessmentsHowItWorksComponent;
  let fixture: ComponentFixture<AssessmentsHowItWorksComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AssessmentsHowItWorksComponent ],
      providers: [ GoogleAnalyticsService ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AssessmentsHowItWorksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
