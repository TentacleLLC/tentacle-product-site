import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PlatformInspectorService } from 'src/app/services';
import { ParticleGenerator } from './particle-generator.component';

describe('ParticleGenerator', () => {
  let component: ParticleGenerator;
  let fixture: ComponentFixture<ParticleGenerator>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ParticleGenerator],
      providers: [PlatformInspectorService],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ParticleGenerator);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
