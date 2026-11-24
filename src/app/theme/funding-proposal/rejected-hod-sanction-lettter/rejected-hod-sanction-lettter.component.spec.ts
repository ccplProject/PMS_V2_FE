import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { RejectedHodSanctionLettterComponent } from './rejected-hod-sanction-lettter.component';

describe('RejectedHodSanctionLettterComponent', () => {
  let component: RejectedHodSanctionLettterComponent;
  let fixture: ComponentFixture<RejectedHodSanctionLettterComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ RejectedHodSanctionLettterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RejectedHodSanctionLettterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
