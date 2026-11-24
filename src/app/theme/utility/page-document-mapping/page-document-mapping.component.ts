import { Component, OnInit, ViewChild } from '@angular/core';
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { first } from 'rxjs/operators';
import { DocumentDropdownService } from 'src/app/shared/Dropdown/DocumentDropdown.service';
import Swal from 'sweetalert2';
import { TranTypeDropdownService } from '../../../shared/Dropdown/TranTypedropdown.service';
import { interval, Subject, Subscription } from 'rxjs';
import { DataTableDirective } from 'angular-datatables';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { PageDocMappingService } from './page-document-mapping-master.service';
import { PmsGridColumn, PmsGridComponent } from 'src/app/shared/pms-grid/pms-grid.component';


class DataTableResponse {
  data: any[];
  draw: number;
  recordsFiltered: number;
  recordsTotal: number;
}

interface PageDocMappingMaster {
  CODE: number,
  NAME: string
}

@Component({
  selector: 'app-page-document-mapping',
  templateUrl: './page-document-mapping.component.html',
  styleUrls: ['./page-document-mapping.component.scss']
})
export class PageDocumentMappingComponent implements OnInit {
  // ---- bways-grid (replaces angular-datatables on this screen) ----
  pmsColumns: PmsGridColumn[] = [
    { title: "Action", actions: true, width: 100 },
    { title: "Code", data: "CODE" },
    { title: "Tran Type", data: "tranType.TRAN_TYPE" },
    { title: "Document", data: "document.NAME" },
    { title: "Status", data: "STATUS_CODE", render: data => (data.STATUS_CODE == 1 ? 'Active':'Inactive') }
  ];
  // the old DataTables ajax function is reused as it is. Arrays the old code kept pushing rows into are emptied before each
  // request (otherwise rows of every visited page piled up).
  pmsAjax = (params: any, callback: any) => {

    (this.dtExportButtonOptions as any).ajax(params, callback);
  };
  pmsRows = () => (this as any).PageDocMapping || [];



  // dtExportButtonOptions: any = {};
  dtExportButtonOptions: DataTables.Settings = {};
  // dtElement: DataTableDirective;
  dtTrigger: Subject<any> = new Subject();
  mySubscription: Subscription
  page: number = 1;
  url = environment.base_url;

  @ViewChild(PmsGridComponent) dtElement: PmsGridComponent;
  dtOptions: DataTables.Settings = {};
  //filter variable
  filterData = {};
  // Created Form Group
  angForm: UntypedFormGroup;
  ngtran
  trantype
  document
  ngDoc
  submitButton: boolean = true
  updateShow: boolean = false
  newbtnShow: boolean = false
  updateID

  PageDocMapping: PageDocMappingMaster[];
  constructor(
    private fb: UntypedFormBuilder,
    private _tranService: TranTypeDropdownService,
    public _document: DocumentDropdownService,
    private http: HttpClient,
    public router: Router,
    public _pageDocMapping: PageDocMappingService,
  ) { }


  ngOnInit(): void {
    this.createForm()
    this._tranService.getTranTypeList().pipe(first()).subscribe((data) => {
      this.trantype = data;
    });
    this._document.getDocList().pipe(first()).subscribe((data) => {
      this.document = data;
    });

    this.dtExportButtonOptions = {
      pagingType: 'full_numbers',
      paging: true,
      pageLength: 10,
      serverSide: true,
      processing: true,
      ajax: (dataTableParameters: any, callback) => {

        dataTableParameters.minNumber = dataTableParameters.start + 1;
        dataTableParameters.maxNumber =
          dataTableParameters.start + dataTableParameters.length;
        let datatableRequestParam: any;
        this.page = dataTableParameters.start / dataTableParameters.length;
        dataTableParameters.columns.forEach(element => {

        });

        this.http
          .post<DataTableResponse>(
            this.url + '/page-mapping',
            dataTableParameters
          ).subscribe(resp => {
            this.PageDocMapping = resp.data;
            callback({
              recordsTotal: resp.recordsTotal,
              recordsFiltered: resp.recordsTotal,
              data: []
            });
          });
      },

      columns: [
        {
          title: 'Action',
        },
        {
          title: 'Code',
          data: 'CODE',
        },
        {
          title: 'Tran Type',
          data: 'TRAN_TYPE',
        },
        {
          title: 'Document',
          data: 'DOC_CODE',
        },
        {
          title: 'Status',
          data: 'STATUS_CODE',
        },
      ],
      dom: 'Blrtip',
    };
  }
  createForm() {
    this.angForm = this.fb.group({
      TRAN_TYPE: ['', [Validators.required]],
      DOC_CODE: ['', [Validators.required]],
      STATUS_CODE: new UntypedFormControl('1'),

    });
  }
  submit(event) {
    //
    let data: any = localStorage.getItem('user');
    let result = JSON.parse(data);
    if (this.angForm.valid) {
      const formVal = this.angForm.value;
      const dataToSend = {
        'TRAN_TYPE': formVal.TRAN_TYPE,
        'DOC_CODE': formVal.DOC_CODE,
        'STATUS_CODE': Number(formVal.STATUS_CODE),
        'USER_NAME': result.USERNAME,
      };
      this._pageDocMapping.postData(dataToSend).subscribe(
        (data1) => {
          Swal.fire("Success!", "Data Added Successfully !", "success");
          this.dtElement.dtInstance.then((dtInstance: DataTables.Api) => {
            dtInstance.ajax.reload()
          });
          this.angForm.reset();
        },
        (error) => {
          if (error.error.statusCode == 500) {
            Swal.fire({
              title: "",
              text: "Server connection issue error code 500",
              icon: "error",
              confirmButtonColor: "#229954",
              confirmButtonText: "OK",
            });
          } else if (error.error.statusCode == 404) {
            Swal.fire({
              title: "",
              // text: "Work in progress",
              text: "Failed to load resource: the server responded with a status of 404 (Not Found)",
              icon: "info",
              // icon: "error",
              confirmButtonColor: "#229954",
              confirmButtonText: "OK",
            });
          }
          else {
            Swal.fire(error.error.error, error.error.message, 'error');
          }
        }
      );
    }
  }
  editClickHandler(CODE) {
    this.submitButton = false
    this.updateShow = true
    this.newbtnShow = true

    this._pageDocMapping.getFormData(CODE).subscribe(data => {

      this.newbtnShow = true;
      this.updateID = data.CODE;

      this.ngtran = data.TRAN_TYPE
      this.ngDoc = data.DOC_CODE
      this.angForm.patchValue({
        STATUS_CODE: data.STATUS_CODE.toString()
      })
    })
  }
  updateData() {
    let data = this.angForm.value;
    data['CODE'] = this.updateID;
    this.submitButton = true
    this.updateShow = false
    this.newbtnShow = false
    this._pageDocMapping.updateData(data).subscribe(() => {
      this.dtElement.dtInstance.then((dtInstance: DataTables.Api) => {
        dtInstance.ajax.reload()
      });
      Swal.fire('Success!', 'Record Updated Successfully !', 'success');
      this.angForm.reset();
    })
  }
  cancel() {
    this.submitButton = true
    this.updateShow = false
    this.newbtnShow = false
    // this.angForm.reset()
    this.createForm()
    this.ngtran = null
    this.ngDoc = null


  }
}
