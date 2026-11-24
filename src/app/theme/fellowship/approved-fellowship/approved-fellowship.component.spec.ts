import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ApprovedFellowshipComponent } from './approved-fellowship.component';

describe('ApprovedFellowshipComponent', () => {
  let component: ApprovedFellowshipComponent;
  let fixture: ComponentFixture<ApprovedFellowshipComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ApprovedFellowshipComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ApprovedFellowshipComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
