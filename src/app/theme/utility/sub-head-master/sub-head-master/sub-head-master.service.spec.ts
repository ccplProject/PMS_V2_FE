import { TestBed } from '@angular/core/testing';

import { SubHeadMasterService } from './sub-head-master.service';

describe('SubHeadMasterService', () => {
  let service: SubHeadMasterService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SubHeadMasterService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
