import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { Connections } from './connections.component';

describe('Connections', () => {
  let component: Connections;
  let fixture: ComponentFixture<Connections>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ Connections ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(Connections);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
