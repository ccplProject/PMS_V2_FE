import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ApprovedProposalComponent } from './approved-proposal.component';

describe('ApprovedProposalComponent', () => {
  let component: ApprovedProposalComponent;
  let fixture: ComponentFixture<ApprovedProposalComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ApprovedProposalComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ApprovedProposalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
