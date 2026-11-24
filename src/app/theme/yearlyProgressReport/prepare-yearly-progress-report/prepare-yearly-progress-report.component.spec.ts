import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { PrepareYearlyProgressReportComponent } from './prepare-yearly-progress-report.component';

describe('PrepareYearlyProgressReportComponent', () => {
  let component: PrepareYearlyProgressReportComponent;
  let fixture: ComponentFixture<PrepareYearlyProgressReportComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PrepareYearlyProgressReportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PrepareYearlyProgressReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
