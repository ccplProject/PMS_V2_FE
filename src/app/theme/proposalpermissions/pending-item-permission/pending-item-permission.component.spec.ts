import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { PendingItemPermissionComponent } from './pending-item-permission.component';

describe('PendingItemPermissionComponent', () => {
  let component: PendingItemPermissionComponent;
  let fixture: ComponentFixture<PendingItemPermissionComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PendingItemPermissionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PendingItemPermissionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
