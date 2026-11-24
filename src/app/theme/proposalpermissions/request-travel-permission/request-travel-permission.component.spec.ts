import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { RequestTravelPermissionComponent } from './request-travel-permission.component';

describe('RequestTravelPermissionComponent', () => {
  let component: RequestTravelPermissionComponent;
  let fixture: ComponentFixture<RequestTravelPermissionComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ RequestTravelPermissionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RequestTravelPermissionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
