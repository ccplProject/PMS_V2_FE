import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { YearlyProgressReportComponent } from './yearly-progress-report.component';

describe('YearlyProgressReportComponent', () => {
  let component: YearlyProgressReportComponent;
  let fixture: ComponentFixture<YearlyProgressReportComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ YearlyProgressReportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(YearlyProgressReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
