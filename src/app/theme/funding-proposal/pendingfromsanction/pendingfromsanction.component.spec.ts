import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { PendingfromsanctionComponent } from './pendingfromsanction.component';

describe('PendingfromsanctionComponent', () => {
  let component: PendingfromsanctionComponent;
  let fixture: ComponentFixture<PendingfromsanctionComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PendingfromsanctionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PendingfromsanctionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
