import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TentacleButtonComponent } from './tentacle-button.component';

describe('TentacleButtonComponent', () => {
  let component: TentacleButtonComponent;
  let fixture: ComponentFixture<TentacleButtonComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TentacleButtonComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TentacleButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
