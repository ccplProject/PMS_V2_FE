import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { AllownceMasterComponent } from './allownce-master.component';

describe('AllownceMasterComponent', () => {
  let component: AllownceMasterComponent;
  let fixture: ComponentFixture<AllownceMasterComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ AllownceMasterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AllownceMasterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
