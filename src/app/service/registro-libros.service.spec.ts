import { TestBed } from '@angular/core/testing';

import { RegistroLibrosService } from './registro-libros.service';

describe('RegistroLibrosService', () => {
  let service: RegistroLibrosService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RegistroLibrosService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
