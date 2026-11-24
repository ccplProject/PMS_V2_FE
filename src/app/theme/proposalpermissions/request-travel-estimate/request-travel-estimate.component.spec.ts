import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { RequestTravelEstimateComponent } from './request-travel-estimate.component';

describe('RequestTravelEstimateComponent', () => {
  let component: RequestTravelEstimateComponent;
  let fixture: ComponentFixture<RequestTravelEstimateComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ RequestTravelEstimateComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RequestTravelEstimateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
