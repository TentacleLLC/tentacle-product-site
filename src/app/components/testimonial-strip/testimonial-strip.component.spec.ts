import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TestimonialStrip } from './testimonial-strip.component';

describe('TestimonialStrip', () => {
  let component: TestimonialStrip;
  let fixture: ComponentFixture<TestimonialStrip>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TestimonialStrip ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TestimonialStrip);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
