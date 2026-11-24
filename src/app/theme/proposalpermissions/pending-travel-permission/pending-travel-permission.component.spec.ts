import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { PendingTravelPermissionComponent } from './pending-travel-permission.component';

describe('PendingTravelPermissionComponent', () => {
  let component: PendingTravelPermissionComponent;
  let fixture: ComponentFixture<PendingTravelPermissionComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PendingTravelPermissionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PendingTravelPermissionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
