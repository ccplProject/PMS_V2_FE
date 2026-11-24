import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { PermissionTravelComponent } from './permission-travel.component';

describe('PermissionTravelComponent', () => {
  let component: PermissionTravelComponent;
  let fixture: ComponentFixture<PermissionTravelComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PermissionTravelComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PermissionTravelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
