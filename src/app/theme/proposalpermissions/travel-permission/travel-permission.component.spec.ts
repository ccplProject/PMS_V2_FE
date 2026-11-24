import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { TravelPermissionComponent } from './travel-permission.component';

describe('TravelPermissionComponent', () => {
  let component: TravelPermissionComponent;
  let fixture: ComponentFixture<TravelPermissionComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ TravelPermissionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TravelPermissionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
