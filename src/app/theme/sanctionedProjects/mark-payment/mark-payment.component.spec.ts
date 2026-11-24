import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { MarkPaymentComponent } from './mark-payment.component';

describe('MarkPaymentComponent', () => {
  let component: MarkPaymentComponent;
  let fixture: ComponentFixture<MarkPaymentComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ MarkPaymentComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MarkPaymentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
