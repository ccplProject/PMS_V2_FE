import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { UpdateFellowComponent } from './update-fellow.component';

describe('UpdateFellowComponent', () => {
  let component: UpdateFellowComponent;
  let fixture: ComponentFixture<UpdateFellowComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ UpdateFellowComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UpdateFellowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
