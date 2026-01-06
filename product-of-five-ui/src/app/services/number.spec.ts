import { TestBed } from '@angular/core/testing';

import { NumberService } from './number';

describe('Number', () => {
  let service: Number;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Number);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
