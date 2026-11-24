import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { MarkPaymentReceiptComponent } from './mark-payment-receipt.component';

describe('MarkPaymentReceiptComponent', () => {
  let component: MarkPaymentReceiptComponent;
  let fixture: ComponentFixture<MarkPaymentReceiptComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ MarkPaymentReceiptComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarkPaymentReceiptComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
