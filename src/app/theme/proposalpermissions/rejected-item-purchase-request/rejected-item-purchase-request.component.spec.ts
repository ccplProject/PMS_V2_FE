import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { RejectedItemPurchaseRequestComponent } from './rejected-item-purchase-request.component';

describe('RejectedItemPurchaseRequestComponent', () => {
  let component: RejectedItemPurchaseRequestComponent;
  let fixture: ComponentFixture<RejectedItemPurchaseRequestComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ RejectedItemPurchaseRequestComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RejectedItemPurchaseRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
