import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ItemPurchaseApprovalAccountsComponent } from './item-purchase-approval-accounts.component';

describe('ItemPurchaseApprovalAccountsComponent', () => {
  let component: ItemPurchaseApprovalAccountsComponent;
  let fixture: ComponentFixture<ItemPurchaseApprovalAccountsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ItemPurchaseApprovalAccountsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ItemPurchaseApprovalAccountsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
