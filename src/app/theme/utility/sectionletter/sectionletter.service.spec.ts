import { TestBed } from '@angular/core/testing';

import { SectionletterService } from './sectionletter.service';

describe('SectionletterService', () => {
  let service: SectionletterService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SectionletterService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
