import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { HodPendingBudgetDistributionComponent } from './hod-pending-budget-distribution.component';

describe('HodPendingBudgetDistributionComponent', () => {
  let component: HodPendingBudgetDistributionComponent;
  let fixture: ComponentFixture<HodPendingBudgetDistributionComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ HodPendingBudgetDistributionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HodPendingBudgetDistributionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
