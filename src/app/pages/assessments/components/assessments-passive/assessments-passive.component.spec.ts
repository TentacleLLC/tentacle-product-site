import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AssessmentsPassiveComponent } from './assessments-passive.component';

describe('AssessmentsPassiveComponent', () => {
  let component: AssessmentsPassiveComponent;
  let fixture: ComponentFixture<AssessmentsPassiveComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AssessmentsPassiveComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AssessmentsPassiveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
