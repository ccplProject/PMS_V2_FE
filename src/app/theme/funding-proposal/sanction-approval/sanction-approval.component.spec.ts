import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { SanctionApprovalComponent } from './sanction-approval.component';

describe('SanctionApprovalComponent', () => {
  let component: SanctionApprovalComponent;
  let fixture: ComponentFixture<SanctionApprovalComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ SanctionApprovalComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SanctionApprovalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
