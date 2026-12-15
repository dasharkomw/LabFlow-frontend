import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TypeAnalyseCreate } from './type-analyse-create';

describe('TypeAnalyseCreate', () => {
  let component: TypeAnalyseCreate;
  let fixture: ComponentFixture<TypeAnalyseCreate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TypeAnalyseCreate],
    }).compileComponents();

    fixture = TestBed.createComponent(TypeAnalyseCreate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
