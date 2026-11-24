import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { FundingAgencyComponent } from './funding-agency.component';

describe('FundingAgencyComponent', () => {
  let component: FundingAgencyComponent;
  let fixture: ComponentFixture<FundingAgencyComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ FundingAgencyComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FundingAgencyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
