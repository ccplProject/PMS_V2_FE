import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { SubRoleComponent } from './sub-role.component';

describe('SubRoleComponent', () => {
  let component: SubRoleComponent;
  let fixture: ComponentFixture<SubRoleComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ SubRoleComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SubRoleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
