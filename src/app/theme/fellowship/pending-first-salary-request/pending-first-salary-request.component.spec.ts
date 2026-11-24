import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { PendingFirstSalaryRequestComponent } from './pending-first-salary-request.component';

describe('PendingFirstSalaryRequestComponent', () => {
  let component: PendingFirstSalaryRequestComponent;
  let fixture: ComponentFixture<PendingFirstSalaryRequestComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PendingFirstSalaryRequestComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PendingFirstSalaryRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
