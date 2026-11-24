import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ForwaredToFundingAgencyComponent } from './forwared-to-funding-agency.component';

describe('ForwaredToFundingAgencyComponent', () => {
  let component: ForwaredToFundingAgencyComponent;
  let fixture: ComponentFixture<ForwaredToFundingAgencyComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ForwaredToFundingAgencyComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ForwaredToFundingAgencyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
