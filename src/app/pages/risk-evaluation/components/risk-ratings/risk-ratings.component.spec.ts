import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RiskRatingsComponent } from './risk-ratings.component';

describe('RiskRatingsComponent', () => {
  let component: RiskRatingsComponent;
  let fixture: ComponentFixture<RiskRatingsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RiskRatingsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RiskRatingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
