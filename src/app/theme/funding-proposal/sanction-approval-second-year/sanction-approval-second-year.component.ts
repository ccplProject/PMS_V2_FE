
// For fetching values from backend

import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Subject } from 'rxjs';
// Creating and maintaining form fields with validation 
import { UntypedFormGroup, UntypedFormBuilder, Validators } from '@angular/forms';
// Displaying Sweet Alert
import Swal from 'sweetalert2';
// Used to Call API
import { HttpClient } from '@angular/common/http';
//
import { NgSelectConfig } from "@ng-select/ng-select";
// 
import { environment } from 'src/environments/environment';
// // Service File For Handling CRUD Operation
import { SanctionApprovalService } from '../sanction-approval/sanction-approval.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NewProposalComponent } from '../../my-project-proposal/new-proposal/new-proposal.component';
// dropdown
import { first } from 'rxjs/operators';
import { DurationDropdownService } from "../../../shared/Dropdown/Duration.dropdown.service";
import { AllocateProjectInchargeDropdownService } from "../../../shared/Dropdown/AllocateProjectIncharge.dropdown.service";
import { DepartmentDropdownService } from 'src/app/shared/Dropdown/Department.dropdown.service';
import { SchemeDropdownService } from 'src/app/shared/Dropdown/SchemeName.dropdown.Service';
import { FundingAgencyDropdownService } from 'src/app/shared/Dropdown/FundingAgency.dropdown.service';
import { NewProposalService } from '../../my-project-proposal/new-proposal/new-proposal.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { EmployeeDropdownService } from "../../../shared/Dropdown/Employeedropdown.service";
import * as moment from 'moment';
import { DocumentDropdownService } from 'src/app/shared/Dropdown/DocumentDropdown.service';

class DataTableResponse {
  data: any[];
  draw: number;
  recordsFiltered: number;
  recordsTotal: number;
}
interface SanctionProposal {
  ID: number,
  name: string;
  department: string;
  schemeName: string;
  projectTitle: string;
  fundAgency: string;
  duration: string;
  cost: string;
  projectIncharge: string;
  sandate: string;
  channelSignedDocument: string;
  uploadForwordingLetter: string;
  uploadPreSanctionedLetter: string;
  selectDate: string;
}
@Component({
  selector: 'app-sanction-approval-second-year',
  templateUrl: './sanction-approval-second-year.component.html',
  styleUrls: ['./sanction-approval-second-year.component.scss']
})
export class SanctionApprovalSecondYearComponent implements OnInit {

    // new-proposal component
     @ViewChild(NewProposalComponent) child: NewProposalComponent;
     //input field autofocus
     @ViewChild("autofocus") myInputField: ElementRef;
     // api
     url = environment.base_url;
     // Created Form Group
     angForm: UntypedFormGroup;
     //for form validation 
     formSubmitted = false;
   
     // Variables for hide/show add and update button
     showButton: boolean = true;
     updateShow: boolean = false;
     newbtnShow: boolean = false;
     //variable to get Id to update
     updateID: number = 0;
     budgetDataHead = ['Action', 'Type', 'Head', 'Sub Head', 'Quantity', 'Estimated Cost']
     tabledata: boolean = false
     clickButton: boolean = false
     isShowntable: boolean = true; // show by default
     isShownform: boolean = false; // hidden by default
     // datatable variables
     dtExportButtonOptions: any = {};
     timeLeft = 5;
     showbtn: boolean = true;
     ngfinyear: any
     // for static Dropdown
     selectedType: number;
     selectedHead: number;
     selectedSubHead: number;
     selectequimentQty: number;
     selectedCar: number;
     selectfundingagency: number;
     selectschemename: number;
     selectdepartname: number;
     selectbankdetail: number;
     selectprojincharge: number;
     selectmodepurchase: number;
     selectedDuration: number;
     budgetData = []
     budgetData1 = []
     // for date control
     maxDate: Date;
     minDate: Date;
     bsValue
     disabledate
     // variable for date
     datemax: string;
     name: any;
     department: any;
     projectTitle: any;
     fundAgency: any;
     showImage: boolean;
     //dropdown ngModel variables
     ngduration: any = null
     ngDepartment: any = null
     ngschemename: any = null
     ngfundAgency: any = null
     ngselectHead: any = null
     ngselectSubHead: any = null
     fundAgencyname: any[];
     projectInchargename: any[];
     duration: any[];
     departmentname: any[];
     schemename: any[];
     selectHead: any[];
     selectSubHead: any[];
     ngprojectIncharge
     projectIncharge: any[];
     page: number = 1;
     filterData = {};
     SanctionProposal: SanctionProposal[];
     Inchargename = []
     id
     documentMaster1 = []
     document = []
     showFields: boolean = false;
     Types = [
       { id: 1, name: "Recurring" },
       { id: 2, name: "Non Recurring" },
     ];
     constructor(
       private http: HttpClient,
       private config: NgSelectConfig,
       private _SanctionApprovalService: SanctionApprovalService,
       private fb: UntypedFormBuilder,
       private route: ActivatedRoute,
       public _DepartmentDropdown: DepartmentDropdownService,
       public _SchemeDropdown: SchemeDropdownService,
       public _FundingAgencyDropdown: FundingAgencyDropdownService,
       public _DurationDropdown: DurationDropdownService,
       public _AllocateProjectInchargeDropdown: AllocateProjectInchargeDropdownService,
       private _newProposal: NewProposalService,
       private _Employee: EmployeeDropdownService,
       public sanitizer: DomSanitizer,
       public router: Router,
       public _documentDropdown: DocumentDropdownService,
     ) {
   
       this.maxDate = new Date();
       this.maxDate.setDate(this.maxDate.getDate());
   
       this.route.params.subscribe(params => {
         this.id = params['data'];
       })
      
     }
     ngOnInit(): void {
       
     }
   
    }