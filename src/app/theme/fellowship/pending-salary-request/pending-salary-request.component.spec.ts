import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { PendingSalaryRequestComponent } from './pending-salary-request.component';

describe('PendingSalaryRequestComponent', () => {
  let component: PendingSalaryRequestComponent;
  let fixture: ComponentFixture<PendingSalaryRequestComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PendingSalaryRequestComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PendingSalaryRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
