import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { FellowFormComponent } from './fellow-form.component';

describe('FellowFormComponent', () => {
  let component: FellowFormComponent;
  let fixture: ComponentFixture<FellowFormComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ FellowFormComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(FellowFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
