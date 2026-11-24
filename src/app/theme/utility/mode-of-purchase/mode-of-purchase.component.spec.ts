import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ModeOfPurchaseComponent } from './mode-of-purchase.component';

describe('ModeOfPurchaseComponent', () => {
  let component: ModeOfPurchaseComponent;
  let fixture: ComponentFixture<ModeOfPurchaseComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ModeOfPurchaseComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModeOfPurchaseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
