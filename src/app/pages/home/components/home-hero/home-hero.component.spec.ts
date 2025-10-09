import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { GoogleAnalyticsService } from '../../../../services';

import { HomeHero } from './home-hero.component';

describe('HomeHero', () => {
  let component: HomeHero;
  let fixture: ComponentFixture<HomeHero>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [HomeHero],
      providers: [GoogleAnalyticsService]
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HomeHero);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
