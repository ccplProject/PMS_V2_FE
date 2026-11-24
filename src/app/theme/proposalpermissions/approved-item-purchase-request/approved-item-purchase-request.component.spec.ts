import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ApprovedItemPurchaseRequestComponent } from './approved-item-purchase-request.component';

describe('ApprovedItemPurchaseRequestComponent', () => {
  let component: ApprovedItemPurchaseRequestComponent;
  let fixture: ComponentFixture<ApprovedItemPurchaseRequestComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ApprovedItemPurchaseRequestComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ApprovedItemPurchaseRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
