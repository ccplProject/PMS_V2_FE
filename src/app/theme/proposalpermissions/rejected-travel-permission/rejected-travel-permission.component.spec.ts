import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { RejectedTravelPermissionComponent } from './rejected-travel-permission.component';

describe('RejectedTravelPermissionComponent', () => {
  let component: RejectedTravelPermissionComponent;
  let fixture: ComponentFixture<RejectedTravelPermissionComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ RejectedTravelPermissionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RejectedTravelPermissionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
