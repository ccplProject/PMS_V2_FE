import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { PendingFellowshipPermissionComponent } from './pending-fellowship-permission.component';

describe('PendingFellowshipPermissionComponent', () => {
  let component: PendingFellowshipPermissionComponent;
  let fixture: ComponentFixture<PendingFellowshipPermissionComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PendingFellowshipPermissionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PendingFellowshipPermissionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
