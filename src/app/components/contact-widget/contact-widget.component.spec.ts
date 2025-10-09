import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';

import { ContactWidgetComponent } from './contact-widget.component';
import { GoogleAnalyticsService } from 'src/app/services';

describe('ContactWidgetComponent', () => {
  let component: ContactWidgetComponent;
  let fixture: ComponentFixture<ContactWidgetComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [ HttpClientTestingModule ],
      declarations: [ ContactWidgetComponent ],
      providers: [ GoogleAnalyticsService ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ContactWidgetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
