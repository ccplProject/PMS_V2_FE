import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { FellowApproveComponent } from './fellow-approve.component';

describe('FellowApproveComponent', () => {
  let component: FellowApproveComponent;
  let fixture: ComponentFixture<FellowApproveComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ FellowApproveComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FellowApproveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
