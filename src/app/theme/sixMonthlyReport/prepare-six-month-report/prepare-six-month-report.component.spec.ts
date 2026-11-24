import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { PrepareSixMonthReportComponent } from './prepare-six-month-report.component';

describe('PrepareSixMonthReportComponent', () => {
  let component: PrepareSixMonthReportComponent;
  let fixture: ComponentFixture<PrepareSixMonthReportComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PrepareSixMonthReportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PrepareSixMonthReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
