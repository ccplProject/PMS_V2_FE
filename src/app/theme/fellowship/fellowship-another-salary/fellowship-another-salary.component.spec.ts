import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { FellowshipAnotherSalaryComponent } from './fellowship-another-salary.component';

describe('FellowshipAnotherSalaryComponent', () => {
  let component: FellowshipAnotherSalaryComponent;
  let fixture: ComponentFixture<FellowshipAnotherSalaryComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ FellowshipAnotherSalaryComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FellowshipAnotherSalaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
