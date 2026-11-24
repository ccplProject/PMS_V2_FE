import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { TravelPermissionRequestsComponent } from './travel-permission-requests.component';

describe('TravelPermissionRequestsComponent', () => {
  let component: TravelPermissionRequestsComponent;
  let fixture: ComponentFixture<TravelPermissionRequestsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ TravelPermissionRequestsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TravelPermissionRequestsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
