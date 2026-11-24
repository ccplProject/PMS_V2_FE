import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ModeOfTravelComponent } from './mode-of-travel.component';

describe('ModeOfTravelComponent', () => {
  let component: ModeOfTravelComponent;
  let fixture: ComponentFixture<ModeOfTravelComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ModeOfTravelComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ModeOfTravelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
