import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { RequestFirstSalaryComponent } from './request-first-salary.component';

describe('RequestFirstSalaryComponent', () => {
  let component: RequestFirstSalaryComponent;
  let fixture: ComponentFixture<RequestFirstSalaryComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ RequestFirstSalaryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RequestFirstSalaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
