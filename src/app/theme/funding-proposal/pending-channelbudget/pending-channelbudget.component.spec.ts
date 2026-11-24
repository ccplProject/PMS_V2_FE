import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { PendingChannelbudgetComponent } from './pending-channelbudget.component';

describe('PendingChannelbudgetComponent', () => {
  let component: PendingChannelbudgetComponent;
  let fixture: ComponentFixture<PendingChannelbudgetComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PendingChannelbudgetComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PendingChannelbudgetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
