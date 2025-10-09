import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { PressViewComponent } from './press-view.component';

import { SeoService } from '../../../services/';

describe('PressViewComponent', () => {
  let component: PressViewComponent;
  let fixture: ComponentFixture<PressViewComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [PressViewComponent],
      imports: [RouterTestingModule],
      providers: [SeoService]
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PressViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
