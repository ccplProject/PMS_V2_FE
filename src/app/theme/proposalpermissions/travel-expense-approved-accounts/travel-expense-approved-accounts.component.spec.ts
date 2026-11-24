import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { TravelExpenseApprovedAccountsComponent } from './travel-expense-approved-accounts.component';

describe('TravelExpenseApprovedAccountsComponent', () => {
  let component: TravelExpenseApprovedAccountsComponent;
  let fixture: ComponentFixture<TravelExpenseApprovedAccountsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ TravelExpenseApprovedAccountsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TravelExpenseApprovedAccountsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
