import { HttpClientTestingModule } from '@angular/common/http/testing';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { GuidesListComponent } from '../list/guides-list.component';

import { SeoService } from '../../../../../services/seo/seo.service';

describe('GuidesListComponent', () => {
  let component: GuidesListComponent;
  let fixture: ComponentFixture<GuidesListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [GuidesListComponent],
      imports: [RouterTestingModule, HttpClientTestingModule],
      providers: [SeoService]
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GuidesListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
