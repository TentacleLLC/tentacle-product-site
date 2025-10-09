import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { GuidesViewComponent } from './guides-view.component';

import { SeoService } from '../../../../../services/seo/seo.service';

describe('GuidesViewComponent', () => {
  let component: GuidesViewComponent;
  let fixture: ComponentFixture<GuidesViewComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [GuidesViewComponent],
      imports: [RouterTestingModule],
      providers: [SeoService]
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GuidesViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
