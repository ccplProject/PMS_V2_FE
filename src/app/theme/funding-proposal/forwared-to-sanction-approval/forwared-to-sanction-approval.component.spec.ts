import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ForwaredToSanctionApprovalComponent } from './forwared-to-sanction-approval.component';

describe('ForwaredToSanctionApprovalComponent', () => {
  let component: ForwaredToSanctionApprovalComponent;
  let fixture: ComponentFixture<ForwaredToSanctionApprovalComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ForwaredToSanctionApprovalComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ForwaredToSanctionApprovalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
