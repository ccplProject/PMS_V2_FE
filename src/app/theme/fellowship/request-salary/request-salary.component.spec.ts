import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { RequestSalaryComponent } from './request-salary.component';

describe('RequestSalaryComponent', () => {
  let component: RequestSalaryComponent;
  let fixture: ComponentFixture<RequestSalaryComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ RequestSalaryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RequestSalaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
