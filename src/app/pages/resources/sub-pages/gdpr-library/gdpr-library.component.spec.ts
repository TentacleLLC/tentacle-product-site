import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { PlatformInspectorService, SeoService } from 'src/app/services';
import { GDPRLibrary } from './gdpr-library.component';

describe('GDPRLibrary', () => {
  let component: GDPRLibrary;
  let fixture: ComponentFixture<GDPRLibrary>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      declarations: [GDPRLibrary],
      providers: [SeoService, PlatformInspectorService]
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GDPRLibrary);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
