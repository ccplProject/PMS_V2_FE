import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { FellowshipSalaryApprovalComponent } from './fellowship-salary-approval.component';

describe('FellowshipSalaryApprovalComponent', () => {
  let component: FellowshipSalaryApprovalComponent;
  let fixture: ComponentFixture<FellowshipSalaryApprovalComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ FellowshipSalaryApprovalComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FellowshipSalaryApprovalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
