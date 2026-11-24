import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { RejectBudgetChannelComponent } from './reject-budget-channel.component';

describe('RejectBudgetChannelComponent', () => {
  let component: RejectBudgetChannelComponent;
  let fixture: ComponentFixture<RejectBudgetChannelComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ RejectBudgetChannelComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RejectBudgetChannelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
