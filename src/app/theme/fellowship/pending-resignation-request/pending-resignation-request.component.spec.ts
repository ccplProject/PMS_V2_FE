import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { PendingResignationRequestComponent } from './pending-resignation-request.component';

describe('PendingResignationRequestComponent', () => {
  let component: PendingResignationRequestComponent;
  let fixture: ComponentFixture<PendingResignationRequestComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PendingResignationRequestComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PendingResignationRequestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
