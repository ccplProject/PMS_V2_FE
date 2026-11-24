import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ApprovedItemPurchasePermissionComponent } from './approved-item-purchase-permission.component';

describe('ApprovedItemPurchasePermissionComponent', () => {
  let component: ApprovedItemPurchasePermissionComponent;
  let fixture: ComponentFixture<ApprovedItemPurchasePermissionComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ApprovedItemPurchasePermissionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ApprovedItemPurchasePermissionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
