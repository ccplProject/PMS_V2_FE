import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { RejectProposalChannelComponent } from './reject-proposal-channel.component';

describe('RejectProposalChannelComponent', () => {
  let component: RejectProposalChannelComponent;
  let fixture: ComponentFixture<RejectProposalChannelComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ RejectProposalChannelComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RejectProposalChannelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
