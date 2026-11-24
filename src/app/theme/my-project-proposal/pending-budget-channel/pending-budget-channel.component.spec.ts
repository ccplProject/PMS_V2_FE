import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { PendingBudgetChannelComponent } from './pending-budget-channel.component';

describe('PendingBudgetChannelComponent', () => {
  let component: PendingBudgetChannelComponent;
  let fixture: ComponentFixture<PendingBudgetChannelComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PendingBudgetChannelComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PendingBudgetChannelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
