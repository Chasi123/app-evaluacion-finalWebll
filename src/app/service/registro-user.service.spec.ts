import { TestBed } from '@angular/core/testing';

import { RegistroUserService } from './registro-user.service';

describe('RegistroUserService', () => {
  let service: RegistroUserService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RegistroUserService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
