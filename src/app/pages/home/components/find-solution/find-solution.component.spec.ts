import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { GoogleAnalyticsService } from 'src/app/services';

import { FindSolution } from './find-solution.component';

describe('FindSolution', () => {
  let component: FindSolution;
  let fixture: ComponentFixture<FindSolution>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [FindSolution],
      providers: [GoogleAnalyticsService],
      imports: [ RouterTestingModule ]
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FindSolution);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
