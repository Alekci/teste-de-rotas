import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Kira } from './kira';

describe('Kira', () => {
  let component: Kira;
  let fixture: ComponentFixture<Kira>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Kira],
    }).compileComponents();

    fixture = TestBed.createComponent(Kira);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
