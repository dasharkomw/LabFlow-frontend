import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TypeAnalyseEdit } from './type-analyse-edit';

describe('TypeAnalyseEdit', () => {
  let component: TypeAnalyseEdit;
  let fixture: ComponentFixture<TypeAnalyseEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TypeAnalyseEdit],
    }).compileComponents();

    fixture = TestBed.createComponent(TypeAnalyseEdit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
