import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { RejectFundingAgencyProposalComponent } from './reject-funding-agency-proposal.component';

describe('RejectFundingAgencyProposalComponent', () => {
  let component: RejectFundingAgencyProposalComponent;
  let fixture: ComponentFixture<RejectFundingAgencyProposalComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ RejectFundingAgencyProposalComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RejectFundingAgencyProposalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
