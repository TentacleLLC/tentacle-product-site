import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { GoogleAnalyticsService, SeoService } from 'src/app/services';

import { ScheduleDemoComponent } from './schedule-demo.component';

describe('ScheduleDemoComponent', () => {
  let component: ScheduleDemoComponent;
  let fixture: ComponentFixture<ScheduleDemoComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ScheduleDemoComponent ],
      imports: [RouterTestingModule],
      providers: [GoogleAnalyticsService, SeoService],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ScheduleDemoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
