import { TestBed } from '@angular/core/testing';

import { HEROService } from './hero.service';

describe('HEROService', () => {
  let service: HEROService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HEROService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
