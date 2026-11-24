import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { SixMonthReportComponent } from './six-month-report.component';

describe('SixMonthReportComponent', () => {
  let component: SixMonthReportComponent;
  let fixture: ComponentFixture<SixMonthReportComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ SixMonthReportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SixMonthReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
