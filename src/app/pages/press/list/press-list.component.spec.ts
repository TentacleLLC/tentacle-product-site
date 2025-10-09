import { HttpClientTestingModule } from '@angular/common/http/testing';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { PressListComponent } from './press-list.component';

import { SeoService } from '../../../services/';

describe('PressListComponent', () => {
  let component: PressListComponent;
  let fixture: ComponentFixture<PressListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [PressListComponent],
      imports: [RouterTestingModule, HttpClientTestingModule],
      providers: [SeoService]
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PressListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
