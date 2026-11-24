import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ItemPurchasePermissionComponent } from './item-purchase-permission.component';

describe('ItemPurchasePermissionComponent', () => {
  let component: ItemPurchasePermissionComponent;
  let fixture: ComponentFixture<ItemPurchasePermissionComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ItemPurchasePermissionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ItemPurchasePermissionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
