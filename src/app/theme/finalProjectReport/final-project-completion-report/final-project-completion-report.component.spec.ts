import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { FinalProjectCompletionReportComponent } from './final-project-completion-report.component';

describe('FinalProjectCompletionReportComponent', () => {
  let component: FinalProjectCompletionReportComponent;
  let fixture: ComponentFixture<FinalProjectCompletionReportComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ FinalProjectCompletionReportComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FinalProjectCompletionReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
