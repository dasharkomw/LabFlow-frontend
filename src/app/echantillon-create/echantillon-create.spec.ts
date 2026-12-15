import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EchantillonCreatee } from './echantillon-create';

describe('EchantillonCreate', () => {
  let component: EchantillonCreatee;
  let fixture: ComponentFixture<EchantillonCreatee>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EchantillonCreatee],
    }).compileComponents();

    fixture = TestBed.createComponent(EchantillonCreatee);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
