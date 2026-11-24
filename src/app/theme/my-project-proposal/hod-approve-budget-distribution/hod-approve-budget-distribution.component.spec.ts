import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { HodApproveBudgetDistributionComponent } from './hod-approve-budget-distribution.component';

describe('HodApproveBudgetDistributionComponent', () => {
  let component: HodApproveBudgetDistributionComponent;
  let fixture: ComponentFixture<HodApproveBudgetDistributionComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ HodApproveBudgetDistributionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HodApproveBudgetDistributionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
