import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { GoogleAnalyticsService } from '../../../../services';

import { CoreFunctionalities } from './core-functionalities.component';
import { MessageService } from '../../message.service';

describe('CoreFunctionalities', () => {
  let component: CoreFunctionalities;
  let fixture: ComponentFixture<CoreFunctionalities>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      declarations: [ CoreFunctionalities ],
      providers: [MessageService, GoogleAnalyticsService]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CoreFunctionalities);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
