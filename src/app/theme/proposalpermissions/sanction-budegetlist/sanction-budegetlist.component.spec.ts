import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { SanctionBudegetlistComponent } from './sanction-budegetlist.component';

describe('SanctionBudegetlistComponent', () => {
  let component: SanctionBudegetlistComponent;
  let fixture: ComponentFixture<SanctionBudegetlistComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ SanctionBudegetlistComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SanctionBudegetlistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
