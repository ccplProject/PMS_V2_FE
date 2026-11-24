import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ItemPurchasePermissionApprovalComponent } from './item-purchase-permission-approval.component';

describe('ItemPurchasePermissionApprovalComponent', () => {
  let component: ItemPurchasePermissionApprovalComponent;
  let fixture: ComponentFixture<ItemPurchasePermissionApprovalComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ItemPurchasePermissionApprovalComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ItemPurchasePermissionApprovalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
