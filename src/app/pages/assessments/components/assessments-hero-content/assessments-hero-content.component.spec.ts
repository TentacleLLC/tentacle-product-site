import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { GoogleAnalyticsService } from 'src/app/services';
import { AssessmentsHeroContent } from './assessments-hero-content.component';

describe('AssessmentsHeroContent', () => {
  let component: AssessmentsHeroContent;
  let fixture: ComponentFixture<AssessmentsHeroContent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AssessmentsHeroContent ],
      providers: [GoogleAnalyticsService]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AssessmentsHeroContent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
