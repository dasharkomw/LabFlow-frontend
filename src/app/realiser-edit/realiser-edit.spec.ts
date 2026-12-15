import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RealiserEdit } from './realiser-edit';

describe('RealiserEdit', () => {
  let component: RealiserEdit;
  let fixture: ComponentFixture<RealiserEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RealiserEdit],
    }).compileComponents();

    fixture = TestBed.createComponent(RealiserEdit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
