import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ApprovedTravelExpensesComponent } from './approved-travel-expenses.component';

describe('ApprovedTravelExpensesComponent', () => {
  let component: ApprovedTravelExpensesComponent;
  let fixture: ComponentFixture<ApprovedTravelExpensesComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ApprovedTravelExpensesComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ApprovedTravelExpensesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
