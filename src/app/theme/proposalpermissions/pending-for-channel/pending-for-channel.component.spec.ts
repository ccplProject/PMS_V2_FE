import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { PendingForChannelComponent } from './pending-for-channel.component';

describe('PendingForChannelComponent', () => {
  let component: PendingForChannelComponent;
  let fixture: ComponentFixture<PendingForChannelComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PendingForChannelComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PendingForChannelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
