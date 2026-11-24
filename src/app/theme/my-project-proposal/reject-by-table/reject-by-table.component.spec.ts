import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { RejectByTableComponent } from './reject-by-table.component';

describe('RejectByTableComponent', () => {
  let component: RejectByTableComponent;
  let fixture: ComponentFixture<RejectByTableComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ RejectByTableComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RejectByTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
