import { TestBed } from '@angular/core/testing';

import { SchemeMasterService } from './scheme-master.service';

describe('SchemeMasterService', () => {
  let service: SchemeMasterService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SchemeMasterService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
