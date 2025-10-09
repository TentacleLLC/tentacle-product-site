import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SeoService } from 'src/app/services';

import { TermsAndDefComponent } from './terms.component';

describe('TermsComponent', () => {
  let component: TermsAndDefComponent;
  let fixture: ComponentFixture<TermsAndDefComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TermsAndDefComponent ],
      providers: [ SeoService ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TermsAndDefComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
