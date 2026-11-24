import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ApprovedResignationRequestComponent } from './approved-resignation-request.component';

describe('ApprovedResignationRequestComponent', () => {
  let component: ApprovedResignationRequestComponent;
  let fixture: ComponentFixture<ApprovedResignationRequestComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ApprovedResignationRequestComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ApprovedResignationRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
