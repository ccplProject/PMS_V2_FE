import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NewProposalService } from '../../my-project-proposal/new-proposal/new-proposal.service';

@Component({
  selector: 'app-sanction-budegetlist',
  templateUrl: './sanction-budegetlist.component.html',
  styleUrls: ['./sanction-budegetlist.component.scss']
})
export class SanctionBudegetlistComponent implements OnInit {

  id
  griddata1 = []
  constructor(private route: ActivatedRoute,
    private _newProposal: NewProposalService,

  ) {
    this.route.params.subscribe(params => {
      this.id = params['data'];
    })
    this.editClickHandler(this.id)

  }

  ngOnInit(): void {
  }


  editClickHandler(TRAN_NO) {
    this._newProposal.getFormData(TRAN_NO).subscribe(data => {

      data.SanctionBudgetTran.forEach(element => {
        if (element.ITEM_TYPE == 'Non Recurring') {
          this.griddata1.push(element)
        }
      });
      data.SanctionBudgetTran.forEach(element => {
        if (element.ITEM_TYPE == 'Recurring') {
          this.griddata1.push(element)
        }
      });

    });



  }


}
