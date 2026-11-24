import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { MidTermProgressReportComponent } from './mid-term-progress-report.component';

describe('MidTermProgressReportComponent', () => {
  let component: MidTermProgressReportComponent;
  let fixture: ComponentFixture<MidTermProgressReportComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ MidTermProgressReportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MidTermProgressReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
