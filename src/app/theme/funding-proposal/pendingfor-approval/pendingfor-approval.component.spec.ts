import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { PendingforApprovalComponent } from './pendingfor-approval.component';

describe('PendingforApprovalComponent', () => {
  let component: PendingforApprovalComponent;
  let fixture: ComponentFixture<PendingforApprovalComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PendingforApprovalComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PendingforApprovalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
