import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ItemPurchasePermissionRequestsComponent } from './item-purchase-permission-requests.component';

describe('ItemPurchasePermissionRequestsComponent', () => {
  let component: ItemPurchasePermissionRequestsComponent;
  let fixture: ComponentFixture<ItemPurchasePermissionRequestsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ItemPurchasePermissionRequestsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ItemPurchasePermissionRequestsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
