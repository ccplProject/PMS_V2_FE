import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { SanctionComponent } from './sanction.component';

describe('SanctionComponent', () => {
  let component: SanctionComponent;
  let fixture: ComponentFixture<SanctionComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ SanctionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SanctionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
