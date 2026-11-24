import {
    AfterViewInit,
    Component,
    ElementRef,
    OnDestroy,
    OnInit,
    ViewChild,
  } from "@angular/core";
  import { FormGroup, UntypedFormBuilder, Validators } from "@angular/forms";
  
  import Swal from "sweetalert2";
  
  import { Observable } from "rxjs";
  // Used to Call API
  import { HttpClient } from "@angular/common/http";
  // API
  import { environment } from "../../../environments/environment";
  import * as moment from "moment";
  import {
    ActivatedRoute,
    NavigationEnd,
    Router,
    RouterLink,
  } from "@angular/router";
 

  
  @Component({
    selector: "app-my-project-proposal",
    templateUrl: "./my-project-proposal.component.html",
  })
  export class MyProjectProposalComponent implements OnInit {
  // api
  url = environment.base_url;
  
    constructor(
      private fb: UntypedFormBuilder,
      public router: Router,
     
    
      private http: HttpClient,
      private route: ActivatedRoute
    ) {}
  
    ngOnInit(): void {
    
    }

  
    ngAfterViewInit(): void {
     
    }
  }
  