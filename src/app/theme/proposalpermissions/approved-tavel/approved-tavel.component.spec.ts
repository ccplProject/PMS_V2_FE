import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ApprovedTavelComponent } from './approved-tavel.component';

describe('ApprovedTavelComponent', () => {
  let component: ApprovedTavelComponent;
  let fixture: ComponentFixture<ApprovedTavelComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ApprovedTavelComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ApprovedTavelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
