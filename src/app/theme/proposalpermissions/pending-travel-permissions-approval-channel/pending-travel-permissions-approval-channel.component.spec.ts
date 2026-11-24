import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { PendingTravelPermissionsApprovalChannelComponent } from './pending-travel-permissions-approval-channel.component';

describe('PendingTravelPermissionsApprovalChannelComponent', () => {
  let component: PendingTravelPermissionsApprovalChannelComponent;
  let fixture: ComponentFixture<PendingTravelPermissionsApprovalChannelComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PendingTravelPermissionsApprovalChannelComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PendingTravelPermissionsApprovalChannelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
