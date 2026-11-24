import { TestBed } from '@angular/core/testing';

import { AllownceMasterService } from './allownce-master.service';

describe('AllownceMasterService', () => {
  let service: AllownceMasterService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AllownceMasterService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
