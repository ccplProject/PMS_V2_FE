import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { FirstPaymentFormComponent } from './first-payment-form.component';

describe('FirstPaymentFormComponent', () => {
  let component: FirstPaymentFormComponent;
  let fixture: ComponentFixture<FirstPaymentFormComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ FirstPaymentFormComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FirstPaymentFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
