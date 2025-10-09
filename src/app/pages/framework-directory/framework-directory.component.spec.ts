import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { FrameworkDirectoryComponent } from './framework-directory.component';
import { GoogleAnalyticsService, SeoService} from 'src/app/services';
import { RouterTestingModule } from '@angular/router/testing';

describe('FrameworkDirectoryComponent', () => {
  let component: FrameworkDirectoryComponent;
  let fixture: ComponentFixture<FrameworkDirectoryComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ FrameworkDirectoryComponent ],
      imports: [RouterTestingModule],
      providers: [SeoService, GoogleAnalyticsService]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FrameworkDirectoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
