import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { PendingProposalChannelComponent } from './pending-proposal-channel.component';

describe('PendingProposalChannelComponent', () => {
  let component: PendingProposalChannelComponent;
  let fixture: ComponentFixture<PendingProposalChannelComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PendingProposalChannelComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PendingProposalChannelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
