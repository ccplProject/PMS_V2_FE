import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { SanctionApprovalSecondYearComponent } from './sanction-approval-second-year.component';

describe('SanctionApprovalSecondYearComponent', () => {
  let component: SanctionApprovalSecondYearComponent;
  let fixture: ComponentFixture<SanctionApprovalSecondYearComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ SanctionApprovalSecondYearComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SanctionApprovalSecondYearComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
