import { Component, OnInit } from '@angular/core';
import { UntypedFormGroup, UntypedFormBuilder, Validators, UntypedFormControl } from "@angular/forms";
import { NgPasswordValidatorOptions } from "ng-password-validator";
// Displaying Sweet Alert
import Swal from "sweetalert2";
import { BasicRegService } from './basic-reg.service'
import { NgSelectConfig } from '@ng-select/ng-select';
import { concat, Observable, of, Subject, throwError } from 'rxjs';
import { catchError, debounceTime, distinctUntilChanged, switchMap, tap, map, filter, first } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../../environments/environment'
import { Router } from '@angular/router';
import { CustomValidators } from './custom-validators';
import { data } from 'jquery';
import { DepartmentDropdownService } from 'src/app/shared/Dropdown/Department.dropdown.service';
import { EmployeeRoleDropdownService } from 'src/app/shared/Dropdown/employeeRole-dropdown.service';
import { UserDefinationService } from 'src/app/theme/utility/user-defination/user-defination.service';

interface Basicreginterface {
  Type: boolean
  Full_Name: string,
  Mobile_No: number,
  Email_Address: string,
  College_Code: string,
  User_Name: string,
  Create_Password: string,
  Confirm_Password: string,
}

@Component({
  selector: 'app-basic-reg',
  templateUrl: './basic-reg.component.html',
  styleUrls: ['./basic-reg.component.scss']
})
export class BasicRegComponent implements OnInit {
  inputValue: string;
  form: UntypedFormGroup;
  options: NgPasswordValidatorOptions = {
    placement: "bottom",
    "animation-duration": 500
  };
  select_toggle: boolean = false;
  // Created Form Group
  angForm: UntypedFormGroup;
  //password block hide and show
  hidenshow: boolean = false;
  toastr: any;

  url = environment.base_url;

  collegeCodeList = []

  questions = []
  selectQue = null

  collgeCode: Observable<any>;
  selectedCode: any = null
  clgCode: boolean = false


  ngDepartment: any;
  selectedRole: any;
  departmentname: any[];
  ROLE: any[];

  constructor(private fb: UntypedFormBuilder, private _basicreg: BasicRegService, private config: NgSelectConfig,
    private http: HttpClient, private router: Router,
    public _DepartmentDropdown: DepartmentDropdownService,
    public _employeeRole: EmployeeRoleDropdownService,
    private userdefinationservice: UserDefinationService,
    ) {


  }

  ngOnInit() {
    this.formInIt();
    this.createForm();
    document.querySelector('body').setAttribute('themebg-pattern', 'theme1');


    this._DepartmentDropdown.getdepartmentList().pipe(first()).subscribe((data) => {
      this.departmentname = data;
    });
    this._employeeRole.getEmployeeRoleList().subscribe(data => {
      let temp = []
      data.forEach(element => {
        if (element.value == 4) {
          temp.push(element)
        }
      });
      this.ROLE = temp
    });
  }

  createForm() {
    this.angForm = this.fb.group({
      Type: new UntypedFormControl('Student'),
      Create_Password: ["", [Validators.required, Validators.pattern]],
      Confirm_Password: ["", [Validators.required, Validators.pattern]],
      NAME: ["", [Validators.pattern, Validators.required]],
      DPT_CODE: ["", [Validators.required]],
      EMP_ROLE_CODE: ["", [Validators.required]],
      EMAIL: ["", [Validators.required, Validators.pattern]],
      CONTACT: ["", [Validators.required, Validators.pattern]],
      USERNAME: ["", [Validators.required, Validators.pattern]],
    });
  }

  //dropdown bind
  trackByFn(item: any) {
    return item.imdbID;
  }

  onInput(event: any): void {
    this.inputValue = event.target.value;
  }

  submit() {
    debugger
      const formVal = this.angForm.value;
   
      const dataToSend = {
        NAME: formVal.NAME,
        DPT_CODE: this.ngDepartment,
        EMP_ROLE_CODE: [4],
        EMAIL: formVal.EMAIL,
        CONTACT: formVal.CONTACT,
        USERNAME: formVal.USERNAME,
        STATUS_CODE: 1,
        PASSWORD: formVal.Confirm_Password,
      }
      this.userdefinationservice.postData(dataToSend).subscribe({
        next:(res:any)=>{
          console.log(res)
        }
      })
      //To clear form
      this.resetForm();
  
  }

  // Reset Function
  resetForm() {
    this.createForm();
    this.selectedCode = null
    this.selectstudent()
  }

  defaultOptions = {
    placement: "bottom",
    "z-index": 0,
    "custom-class": "custom-class",
    shadow: true,
    theme: "pro",
    offset: 8,
    heading: "Password Policy",
    successMessage: "Awesome! Password requirement fulfilled.",
    rules: {
      password: {
        type: "range",
        length: 12,
        min: 8,
        max: 12,
      },
      "include-symbol": true,
      "include-number": true,
      "include-lowercase-characters": true,
      "include-uppercase-characters": true,
    }
  };

  formInIt(): void {
    this.form = this.fb.group({
      theme: ["pro"],
      placement: ["bottom"],
      shadow: [true],
      "custom-class": [""],
      "z-index": [""],
      "animation-duration": [""],
      offset: ["10"],
      width: [""],
      "max-width": [""],
      top: [""],
      left: [""],
      password: [true],
      "include-uppercase-characters": [true],
      "include-lowercase-characters": [true],
      "include-symbol": [true],
      "include-number": [true],
      type: ["range"],
      length: [""],
      min: ["8"],
      max: ["12"],
      heading: [""],
      successMessage: [""],
    });
    this.formOnChange();
  }

  isValid(event: boolean): void {
    if (this.inputValue && this.inputValue.length) {
      if (event) {
        this.toastr.success("Password is Valid.", "Successful!");
      } else {
        this.toastr.error("Password is invalid.", "Error!");
      }
    }

  }

  formOnChange(): void {
    this.form.valueChanges.subscribe((value: any) => {
      this.options["rules"] = {
        "include-lowercase-characters": value["include-lowercase-characters"],
        "include-uppercase-characters": value["include-uppercase-characters"],
        "include-symbol": value["include-symbol"],
        "include-number": value["include-number"],
        password: value.password ? {
          type: value.type,
          length: value.length,
          min: value.min,
          max: value.max,
        } : false
      };

      this.updateOptions({ ...value });

    });

    this.form.get("type").valueChanges.subscribe((type: string) => {
      switch (type) {
        case "range":
          this.form.patchValue({
            length: "",
            min: "8",
            max: "12",
          });
          break;
        case "number":
          this.form.patchValue({
            length: "12",
            min: "",
            max: "",
          });
      }

    });

    this.form.get("top").valueChanges.subscribe((top: string) => {
      this.options["position"] = {
        top: +top,
        left: this.form.get("left").value ? +this.form.get("left").value : 0
      };
    });

    this.form.get("left").valueChanges.subscribe((left: string) => {
      this.options["position"] = {
        left: +left,
        top: this.form.get("top").value ? +this.form.get("top").value : 0
      };
    });
  }

  updateOptions(value: any): void {
    delete value.top;
    delete value.left;
    delete value["include-uppercase-characters"];
    delete value["include-lowercase-characters"];
    delete value["include-symbol"];
    delete value["include-number"];
    delete value.password;
    delete value.type;
    delete value.length;
    delete value.min;
    delete value.max;

    this.options = { ...this.options, ...value };
    this.applyDefault(this.options);

  }

  applyDefault(obj) {
    for (let propName in obj) {
      if (obj[propName] === "") {
        this.options[propName] = this.defaultOptions[propName];
      }
    }
  }

  //toggle select college code
  select() {
    this.clgCode = true
    this.select_toggle = !this.select_toggle;
  }

  selectanybody() {
    this.select_toggle = false;
    this.clgCode = false
    this.selectedCode = null
  }

  selectstudent() {
    this.select_toggle = false;
    this.clgCode = false
    this.selectedCode = null
  }

  //function to confirm password
  checkPassword() {
    let password1 = ((document.getElementById("Create_Password") as HTMLInputElement).value);
    let password2 = ((document.getElementById("Confirm_Password") as HTMLInputElement).value);
    // If password not entered
    if (password1 == '') {
      Swal.fire("Warning!", "Please enter Password !", "warning");
    }
    // If confirm password not entered
    else if (password2 == '') {
      Swal.fire("Warning!", "Please enter confirm password!", "warning");
    }
    // If Not same return False.    
    else if (password1 != password2) {
      Swal.fire("Warning!", "Password did not match: Please try again...!", "warning");
    }
  }
}
