import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { GoogleAnalyticsService } from 'src/app/services';

import { FrameworkOfferings } from './framework-offerings.component';

describe('FrameworkOfferings', () => {
  let component: FrameworkOfferings;
  let fixture: ComponentFixture<FrameworkOfferings>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [FrameworkOfferings],
      providers: [GoogleAnalyticsService],
      imports: [ RouterTestingModule ]
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FrameworkOfferings);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
