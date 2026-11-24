import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { SubHeadMasterComponent } from './sub-head-master.component';

describe('SubHeadMasterComponent', () => {
  let component: SubHeadMasterComponent;
  let fixture: ComponentFixture<SubHeadMasterComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ SubHeadMasterComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SubHeadMasterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
