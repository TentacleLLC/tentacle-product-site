import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AssessmentsFormalComponent } from './assessments-formal.component';

describe('AssessmentsFormalComponent', () => {
  let component: AssessmentsFormalComponent;
  let fixture: ComponentFixture<AssessmentsFormalComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AssessmentsFormalComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AssessmentsFormalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
