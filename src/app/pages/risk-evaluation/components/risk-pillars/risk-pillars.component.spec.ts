import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RiskPillarsComponent } from './risk-pillars.component';

describe('RiskPillarsComponent', () => {
  let component: RiskPillarsComponent;
  let fixture: ComponentFixture<RiskPillarsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RiskPillarsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RiskPillarsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
