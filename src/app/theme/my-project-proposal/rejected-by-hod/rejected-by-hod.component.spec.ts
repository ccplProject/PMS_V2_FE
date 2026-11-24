import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { RejectedByHodComponent } from './rejected-by-hod.component';

describe('RejectedByHodComponent', () => {
  let component: RejectedByHodComponent;
  let fixture: ComponentFixture<RejectedByHodComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ RejectedByHodComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RejectedByHodComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
