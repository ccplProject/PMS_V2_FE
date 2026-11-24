import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ApprovedTravelPermissionComponent } from './approved-travel-permission.component';

describe('ApprovedTravelPermissionComponent', () => {
  let component: ApprovedTravelPermissionComponent;
  let fixture: ComponentFixture<ApprovedTravelPermissionComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ApprovedTravelPermissionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ApprovedTravelPermissionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
