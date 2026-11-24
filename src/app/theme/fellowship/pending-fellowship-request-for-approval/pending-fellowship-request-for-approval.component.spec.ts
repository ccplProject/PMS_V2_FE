import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { PendingFellowshipRequestForApprovalComponent } from './pending-fellowship-request-for-approval.component';

describe('PendingFellowshipRequestForApprovalComponent', () => {
  let component: PendingFellowshipRequestForApprovalComponent;
  let fixture: ComponentFixture<PendingFellowshipRequestForApprovalComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PendingFellowshipRequestForApprovalComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PendingFellowshipRequestForApprovalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
