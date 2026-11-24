import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { RequestForItemPurchasePermissionComponent } from './request-for-item-purchase-permission.component';

describe('RequestForItemPurchasePermissionComponent', () => {
  let component: RequestForItemPurchasePermissionComponent;
  let fixture: ComponentFixture<RequestForItemPurchasePermissionComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ RequestForItemPurchasePermissionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RequestForItemPurchasePermissionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
