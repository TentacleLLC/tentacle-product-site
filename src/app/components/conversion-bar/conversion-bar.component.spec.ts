import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { GoogleAnalyticsService } from 'src/app/services';
import { RouterTestingModule } from '@angular/router/testing';

import { ConversionBar } from './conversion-bar.component';

describe('ConversionBar', () => {
  let component: ConversionBar;
  let fixture: ComponentFixture<ConversionBar>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ConversionBar],
      imports: [RouterTestingModule],
      providers: [GoogleAnalyticsService]
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConversionBar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
