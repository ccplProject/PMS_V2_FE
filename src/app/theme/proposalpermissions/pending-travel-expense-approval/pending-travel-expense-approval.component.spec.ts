import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { PendingTravelExpenseApprovalComponent } from './pending-travel-expense-approval.component';

describe('PendingTravelExpenseApprovalComponent', () => {
  let component: PendingTravelExpenseApprovalComponent;
  let fixture: ComponentFixture<PendingTravelExpenseApprovalComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PendingTravelExpenseApprovalComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PendingTravelExpenseApprovalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
