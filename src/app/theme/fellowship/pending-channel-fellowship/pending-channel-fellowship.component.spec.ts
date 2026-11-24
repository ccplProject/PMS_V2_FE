import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { PendingChannelFellowshipComponent } from './pending-channel-fellowship.component';

describe('PendingChannelFellowshipComponent', () => {
  let component: PendingChannelFellowshipComponent;
  let fixture: ComponentFixture<PendingChannelFellowshipComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PendingChannelFellowshipComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PendingChannelFellowshipComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
