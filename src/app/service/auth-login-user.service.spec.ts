import { TestBed } from '@angular/core/testing';

import { AuthLoginUserService } from './auth-login-user.service';

describe('AuthLoginUserService', () => {
  let service: AuthLoginUserService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthLoginUserService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
