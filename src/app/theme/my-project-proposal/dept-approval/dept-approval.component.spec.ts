import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { DeptApprovalComponent } from './dept-approval.component';

describe('DeptApprovalComponent', () => {
  let component: DeptApprovalComponent;
  let fixture: ComponentFixture<DeptApprovalComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ DeptApprovalComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DeptApprovalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
