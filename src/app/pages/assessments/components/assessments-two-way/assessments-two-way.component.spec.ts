import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AssessmentsTwoWayComponent } from './assessments-two-way.component';

describe('AssessmentsTwoWayComponent', () => {
  let component: AssessmentsTwoWayComponent;
  let fixture: ComponentFixture<AssessmentsTwoWayComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AssessmentsTwoWayComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AssessmentsTwoWayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
