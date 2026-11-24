import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { StatementOfExpenditureComponent } from './statement-of-expenditure.component';

describe('StatementOfExpenditureComponent', () => {
  let component: StatementOfExpenditureComponent;
  let fixture: ComponentFixture<StatementOfExpenditureComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ StatementOfExpenditureComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(StatementOfExpenditureComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
