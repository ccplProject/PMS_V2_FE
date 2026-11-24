import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { PrepareMidTermProgressReportComponent } from './prepare-mid-term-progress-report.component';

describe('PrepareMidTermProgressReportComponent', () => {
  let component: PrepareMidTermProgressReportComponent;
  let fixture: ComponentFixture<PrepareMidTermProgressReportComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PrepareMidTermProgressReportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PrepareMidTermProgressReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
