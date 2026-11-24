import { Component, OnInit } from '@angular/core';
import { UntypedFormGroup, UntypedFormBuilder, Validators } from '@angular/forms';
import { first } from 'rxjs/operators';
import { RoledataDropdown } from '../../shared/Dropdown/roledataDropdown.service';
import { AddUSerService } from './adduser.service';
import Swal from "sweetalert2";


@Component({
  selector: 'app-adduser',
  templateUrl: './adduser.component.html',
  styleUrls: ['./adduser.component.scss']
})
export class AdduserComponent implements OnInit {


  // Created Form Group
  angForm: UntypedFormGroup;
  // DATE VARIABLE
  maxDate: Date;
  minDate: Date;
  role: any[]
  ngrole: any
  showButton: boolean = true
  

  constructor(private fb: UntypedFormBuilder,
    private _role: RoledataDropdown,
    private _addUser: AddUSerService,
    ) {

    this.maxDate = new Date();
    this.minDate = new Date();
    this.maxDate.setDate(this.maxDate.getDate());
    this.minDate.setDate(this.minDate.getDate());
  }
  ngOnInit(): void {
    this.createForm();
    this._role.getRoleList().pipe(first())
      .subscribe((data) => {
        
        this.role = data;
      });
  }
 
  // Method to handle validation of form
  createForm() {
    this.angForm = this.fb.group({
      F_NAME: ['', [Validators.required, Validators.pattern]],
      L_NAME: ['', [Validators.required, Validators.pattern]],
      DOB: [''],
      MOB_NO: ['', [Validators.required, Validators.pattern]],
      EMAIL: ['', [Validators.required, Validators.pattern]],
      ROLE: ['', [Validators.required]],
      USER_NAME: ['', [Validators.required, Validators.pattern]],
      STATUS: ['', [Validators.required, Validators.pattern]],
    });
  }

  submit(event) {
    

    const formVal = this.angForm.value;

    const dataToSend = {
      'F_NAME': formVal.F_NAME,
      'L_NAME': formVal.L_NAME,
      'DOB': formVal.DOB,
      'MOB_NO': formVal.MOB_NO,
      'EMAIL': formVal.EMAIL,
      'ROLE': formVal.ROLE,
      'USER_NAME': formVal.USER_NAME,
      'STATUS': formVal.STATUS,

    }
 
    this._addUser.postData(dataToSend).subscribe(data => {
      Swal.fire({
        icon: 'success',
        title: 'Account Created successfully!',
        html:
          '<b>NAME : </b>' + data.AC_NAME + ',' + '<br>' +
          '<b>ACCOUNT NO : </b>' + data.BANKACNO + '<br>'
      })


    }, (error) => {
      console.log(error)
    })


  }
}
