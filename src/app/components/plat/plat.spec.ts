import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Plat } from './plat';

describe('Plat', () => {
  let component: Plat;
  let fixture: ComponentFixture<Plat>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Plat]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Plat);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
