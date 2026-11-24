import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { RejectedItemPurchasePermissionComponent } from './rejected-item-purchase-permission.component';

describe('RejectedItemPurchasePermissionComponent', () => {
  let component: RejectedItemPurchasePermissionComponent;
  let fixture: ComponentFixture<RejectedItemPurchasePermissionComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ RejectedItemPurchasePermissionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RejectedItemPurchasePermissionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
