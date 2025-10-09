import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FrameworksInfoStrip } from './frameworks-info-strip.component';

describe('FrameworksInfoStrip', () => {
  let component: FrameworksInfoStrip;
  let fixture: ComponentFixture<FrameworksInfoStrip>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FrameworksInfoStrip ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FrameworksInfoStrip);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
