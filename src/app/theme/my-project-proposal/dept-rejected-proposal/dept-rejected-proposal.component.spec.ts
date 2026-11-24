import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { DeptRejectedProposalComponent } from './dept-rejected-proposal.component';

describe('DeptRejectedProposalComponent', () => {
  let component: DeptRejectedProposalComponent;
  let fixture: ComponentFixture<DeptRejectedProposalComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ DeptRejectedProposalComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DeptRejectedProposalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
