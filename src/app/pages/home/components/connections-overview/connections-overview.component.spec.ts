import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ConnectionsOverview } from './connections-overview.component';

describe('ConnectionsOverview', () => {
  let component: ConnectionsOverview;
  let fixture: ComponentFixture<ConnectionsOverview>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ConnectionsOverview ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConnectionsOverview);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
