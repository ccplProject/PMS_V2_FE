import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ApplyForFellowshipComponent } from './apply-for-fellowship.component';

describe('ApplyForFellowshipComponent', () => {
  let component: ApplyForFellowshipComponent;
  let fixture: ComponentFixture<ApplyForFellowshipComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ApplyForFellowshipComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ApplyForFellowshipComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
