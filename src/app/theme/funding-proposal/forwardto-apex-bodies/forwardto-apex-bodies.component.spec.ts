import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ForwardtoApexBodiesComponent } from './forwardto-apex-bodies.component';

describe('ForwardtoApexBodiesComponent', () => {
  let component: ForwardtoApexBodiesComponent;
  let fixture: ComponentFixture<ForwardtoApexBodiesComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ForwardtoApexBodiesComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ForwardtoApexBodiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
