import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { PrepareProjectCompletionReportComponent } from './prepare-project-completion-report.component';

describe('PrepareProjectCompletionReportComponent', () => {
  let component: PrepareProjectCompletionReportComponent;
  let fixture: ComponentFixture<PrepareProjectCompletionReportComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PrepareProjectCompletionReportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PrepareProjectCompletionReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
