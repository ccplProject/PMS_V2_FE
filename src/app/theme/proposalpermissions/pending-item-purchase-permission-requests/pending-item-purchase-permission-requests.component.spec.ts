import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { PendingItemPurchasePermissionRequestsComponent } from './pending-item-purchase-permission-requests.component';

describe('PendingItemPurchasePermissionRequestsComponent', () => {
  let component: PendingItemPurchasePermissionRequestsComponent;
  let fixture: ComponentFixture<PendingItemPurchasePermissionRequestsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PendingItemPurchasePermissionRequestsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PendingItemPurchasePermissionRequestsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
