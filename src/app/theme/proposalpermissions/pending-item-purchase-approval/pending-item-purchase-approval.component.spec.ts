import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { PendingItemPurchaseApprovalComponent } from './pending-item-purchase-approval.component';

describe('PendingItemPurchaseApprovalComponent', () => {
  let component: PendingItemPurchaseApprovalComponent;
  let fixture: ComponentFixture<PendingItemPurchaseApprovalComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PendingItemPurchaseApprovalComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PendingItemPurchaseApprovalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
