import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RealiserCreate } from './realiser-create';

describe('RealiserCreate', () => {
  let component: RealiserCreate;
  let fixture: ComponentFixture<RealiserCreate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RealiserCreate],
    }).compileComponents();

    fixture = TestBed.createComponent(RealiserCreate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
