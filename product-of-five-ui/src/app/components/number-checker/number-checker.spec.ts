import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NumberChecker } from './number-checker';

describe('NumberChecker', () => {
  let component: NumberChecker;
  let fixture: ComponentFixture<NumberChecker>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NumberChecker]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NumberChecker);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
