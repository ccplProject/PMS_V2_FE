import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { OpenBudgetHeadComponent } from './open-budget-head.component';

describe('OpenBudgetHeadComponent', () => {
  let component: OpenBudgetHeadComponent;
  let fixture: ComponentFixture<OpenBudgetHeadComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ OpenBudgetHeadComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(OpenBudgetHeadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
