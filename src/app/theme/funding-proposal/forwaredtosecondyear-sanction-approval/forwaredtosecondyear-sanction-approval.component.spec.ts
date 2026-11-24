import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ForwaredtosecondyearSanctionApprovalComponent } from './forwaredtosecondyear-sanction-approval.component';

describe('ForwaredtosecondyearSanctionApprovalComponent', () => {
  let component: ForwaredtosecondyearSanctionApprovalComponent;
  let fixture: ComponentFixture<ForwaredtosecondyearSanctionApprovalComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ForwaredtosecondyearSanctionApprovalComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ForwaredtosecondyearSanctionApprovalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
