import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { FundSanctionProjectComponent } from './fund-sanction-project.component';

describe('FundSanctionProjectComponent', () => {
  let component: FundSanctionProjectComponent;
  let fixture: ComponentFixture<FundSanctionProjectComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ FundSanctionProjectComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FundSanctionProjectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
