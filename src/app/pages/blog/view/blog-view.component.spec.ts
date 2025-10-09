import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { BlogViewComponent } from './blog-view.component';

import { SeoService } from '../../../services/';

describe('BlogListComponent', () => {
  let component: BlogViewComponent;
  let fixture: ComponentFixture<BlogViewComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [BlogViewComponent],
      imports: [RouterTestingModule],
      providers: [SeoService]
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BlogViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
