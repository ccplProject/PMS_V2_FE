import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { RejectedFellowshipPermissionComponent } from './rejected-fellowship-permission.component';

describe('RejectedFellowshipPermissionComponent', () => {
  let component: RejectedFellowshipPermissionComponent;
  let fixture: ComponentFixture<RejectedFellowshipPermissionComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ RejectedFellowshipPermissionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RejectedFellowshipPermissionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
