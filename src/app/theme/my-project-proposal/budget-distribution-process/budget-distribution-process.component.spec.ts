import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { BudgetDistributionProcessComponent } from './budget-distribution-process.component';

describe('BudgetDistributionProcessComponent', () => {
  let component: BudgetDistributionProcessComponent;
  let fixture: ComponentFixture<BudgetDistributionProcessComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ BudgetDistributionProcessComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BudgetDistributionProcessComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
