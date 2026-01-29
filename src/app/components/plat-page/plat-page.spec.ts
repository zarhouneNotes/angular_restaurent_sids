import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlatPage } from './plat-page';

describe('PlatPage', () => {
  let component: PlatPage;
  let fixture: ComponentFixture<PlatPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlatPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlatPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
