import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { TravelExpenseApprovalAccountsComponent } from './travel-expense-approval-accounts.component';

describe('TravelExpenseApprovalAccountsComponent', () => {
  let component: TravelExpenseApprovalAccountsComponent;
  let fixture: ComponentFixture<TravelExpenseApprovalAccountsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ TravelExpenseApprovalAccountsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TravelExpenseApprovalAccountsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
