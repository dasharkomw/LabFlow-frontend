import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RealiserComponent } from './realiser-component';

describe('RealiserComponent', () => {
  let component: RealiserComponent;
  let fixture: ComponentFixture<RealiserComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RealiserComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(RealiserComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
