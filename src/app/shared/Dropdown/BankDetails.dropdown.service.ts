import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { cachedGet } from './dropdown-cache';
import { environment } from '../../../environments/environment';
import { of } from 'rxjs'; // <-- import this at the top

@Injectable()
export class BankDetailsDropdownService {
  bankDetailsObject = new Array();
  paymentDetailsObject = new Array();
  receiptDetailsObject = new Array();
  url = environment.base_url;

  constructor(private http: HttpClient) { }
  // public getbankDetailsList() {
  //     this.bankDetailsObject = [];
  //     return this.http.get<any>('http://210.212.190.40:88/registration/banklist')
  //         .pipe(map(ele => {
  //             ele.forEach(element => {
  //                 let obj = { label: element.NAME, value: element.CODE };
  //                 this.bankDetailsObject.push(obj)
  //             });
  //             return this.bankDetailsObject;
  //         }));
  // }



//    public getbankDetailsList() {
//     debugger
//         this.bankDetailsObject = [];
//         return this.http.get<any>('https://paysuk.unishivaji.ac.in:8009/registration/banklist')
//             .pipe(map(ele => {
//                 ele.forEach(element => {
//                     let obj = { label: element.NAME, value: element.CODE };
//                     this.bankDetailsObject.push(obj)
//                 });
//                 return this.bankDetailsObject;
//             }));
//     }



public getbankDetailsList() {

    const data = [
  {"CODE": 1018, "NAME": "ICICI BANK"},
  {"CODE": 1019, "NAME": "BANK OF BARODA"},
  {"CODE": 1020, "NAME": "HDFC BANK"},
  {"CODE": 1021, "NAME": "VIRTUAL BANK (PFMS) A/C 1"},
  {"CODE": 1022, "NAME": "VIRTUAL BANK PMUSHA"},
  {"CODE": 1001, "NAME": "The United Western Bank (S U CAMPUS)"},
  {"CODE": 1002, "NAME": "UCO BANK"},
  {"CODE": 1003, "NAME": "BANK OF MAHARASHTRA"},
  {"CODE": 1004, "NAME": "BANK OF INDIA"},
  {"CODE": 1005, "NAME": "Canara Bank"},
  {"CODE": 1006, "NAME": "STATE BANK OF INDIA"},
  {"CODE": 1007, "NAME": "Industrial Development Bank of India Ltd."},
  {"CODE": 1008, "NAME": "BANK OF MAHARASHTRA  (LAXMIPURI)"},
  {"CODE": 1009, "NAME": "THE UNITED WESTERN BANK (SHIVAJI CHOWK)"},
  {"CODE": 1010, "NAME": "GOVT. OF INDIA (SAVING BOND) (ICICI BANK)"},
  {"CODE": 1011, "NAME": "UNION BANK OF INDIA"},
  {"CODE": 1012, "NAME": "GOVT. OF INDIA (SAVING BOND) (IDBI BANK)"},
  {"CODE": 1013, "NAME": "BANK OF MAHARASHTRA (S U CAMPUS)"},
  {"CODE": 1014, "NAME": "CENTRAL BANK OF INDIA"},
  {"CODE": 1015, "NAME": "IDBI LTD.,(EXT COUNTER)"},
  {"CODE": 1016, "NAME": "MAHARASHTRA KNOWLEDGE CORP. LTD.(SHARES)"},
  {"CODE": 1017, "NAME": "AXIS BANK"},
  {"CODE": 1023, "NAME": "PUNJAB NATIONAL BANK"}
]

    return of(data).pipe(
        map((response: any[]) =>
            response.map(item => ({
                label: item.NAME,
                value: item.CODE
            }))
        )
    );
}



     public getpaymentDetailsList() {
        this.paymentDetailsObject = [];

        // OLD: return this.http.get<any>('https://paysuk.unishivaji.ac.in:8009/registration/paymentcode')
        return cachedGet<any>(this.http, 'https://paysuk.unishivaji.ac.in:8009/registration/paymentcode')
            .pipe(map(ele => {
                ele.forEach(element => {
                    let obj = { label: element.BUDGET_CODE, value: element.GL_ACNO };
                    this.paymentDetailsObject.push(obj)
                });
                return this.paymentDetailsObject;
            }));
    }
    public getreceiptDetailsList() {
        this.receiptDetailsObject = [];
        // OLD: return this.http.get<any>('https://paysuk.unishivaji.ac.in:8009/registration/receiptList')
        return cachedGet<any>(this.http, 'https://paysuk.unishivaji.ac.in:8009/registration/receiptList')
            .pipe(map(ele => {
               
                ele.forEach(element => {
                    let obj = { label: element.BUDGET_CODE, value: element.GL_ACNO };
                    this.receiptDetailsObject.push(obj)
                });
                return this.receiptDetailsObject;
            }));
    }
 
  // public getbankDetailsList() {
  //   // Static data (you can customize this)
  //   const staticBankList = [
  //     { NAME: 'State Bank of India', CODE: '1' },
  //     { NAME: 'HDFC Bank', CODE: '2' },
  //     { NAME: 'ICICI Bank', CODE: '3' },
  //     { NAME: 'Bank of Baroda', CODE: '4' },
  //   ];

  //   // Convert to the same format your app expects
  //   const bankDetailsObject = staticBankList.map(element => ({
  //     label: element.NAME,
  //     value: element.CODE,
  //   }));

  //   // Return as observable (so other code still works)
  //   return of(bankDetailsObject);
  // }



  // public getpaymentDetailsList() {
  //     this.paymentDetailsObject = [];
  //     return this.http.get<any>('http://210.212.190.40:88/registration/paymentcode')
  //         .pipe(map(ele => {
  //             ele.forEach(element => {
  //                 let obj = { label: element.BUDGET_CODE, value: element.GL_ACNO };
  //                 this.paymentDetailsObject.push(obj)
  //             });
  //             return this.paymentDetailsObject;
  //         }));
  // }






  // public getreceiptDetailsList() {
  //     this.receiptDetailsObject = [];
  //     return this.http.get<any>('http://210.212.190.40:88/registration/receiptList')
  //         .pipe(map(ele => {

  //             ele.forEach(element => {
  //                 let obj = { label: element.BUDGET_CODE, value: element.GL_ACNO };
  //                 this.receiptDetailsObject.push(obj)
  //             });
  //             return this.receiptDetailsObject;
  //         }));
  // }



  // public getpaymentDetailsList() {
  //   const receiptHead = [
  //     { label: 'A.2', value: 1 },
  //     { label: 'D.1', value: 2 },
  //     { label: 'D.2', value: 3 },
  //     { label: 'D.3', value: 4 },
  //     { label: 'D.4', value: 5 },
  //     { label: 'E.3', value: 5 },

  //   ];

  //   //   // return as observable (so existing .pipe(first()).subscribe(...) still works)
  //   return of(receiptHead);
  // }


  // public getreceiptDetailsList() {
  //   const receiptHead = [
  //     { label: 'A.2', value: 1 },
  //     { label: 'D.1', value: 2 },
  //     { label: 'D.2', value: 3 },
  //     { label: 'D.3', value: 4 },
  //     { label: 'D.4', value: 5 },
  //     { label: 'E.3', value: 5 },
  //   ];

  //   // return as observable (so existing .pipe(first()).subscribe(...) still works)
  //   return of(receiptHead);
  // }





}