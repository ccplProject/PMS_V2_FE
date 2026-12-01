import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { ProjectYearService } from './project-year.service';

/**
 * PI screen: close year 1 of a two-year project and start year 2.
 * Shows the PI's projects; for the selected one it shows what is still pending, the unspent amount of every head that will be
 * carried forward into year 2, and the cash position. Closing is irreversible.
 */
@Component({
  selector: 'app-project-year',
  templateUrl: './project-year.component.html',
  styleUrls: ['./project-year.component.scss']
})
export class ProjectYearComponent implements OnInit {
  projects: any[] = [];
  selected: any = null;   // preview of the selected project
  loading = false;
  closing = false;

  constructor(private _service: ProjectYearService) { }

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects() {
    this.loading = true;
    this._service.myProjects().subscribe(
      res => { this.projects = res || []; this.loading = false; },
      () => { this.loading = false; Swal.fire('Error', 'Could not load your projects.', 'error'); }
    );
  }

  open(project: any) {
    this.selected = null;
    this.loading = true;
    this._service.preview(project.TRAN_NO).subscribe(
      res => { this.selected = res; this.loading = false; },
      err => { this.loading = false; Swal.fire('Error', err?.error?.message || 'Could not load the project.', 'error'); }
    );
  }

  back() {
    this.selected = null;
    this.loadProjects();
  }

  close() {
    if (!this.selected || !this.selected.CAN_CLOSE || this.closing) { return; }
    Swal.fire({
      title: 'Close Year 1?',
      html: 'Year 1 of project <b>' + this.selected.TRAN_NO + '</b> will be closed <b>permanently</b>.<br>'
        + 'Unspent amount of Rs. <b>' + this.selected.TOTAL_CARRY_FORWARD + '</b> will be carried forward to year 2.<br>'
        + 'No change will be possible in year 1 after this. This cannot be undone.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      confirmButtonText: 'Yes, close Year 1',
      cancelButtonText: 'Cancel'
    }).then(r => {
      if (!r.isConfirmed) { return; }
      this.closing = true;
      this._service.close(this.selected.TRAN_NO).subscribe(
        () => {
          this.closing = false;
          Swal.fire('Done', 'Year 1 is closed. The project is now in Year 2.', 'success');
          this.back();
        },
        err => {
          this.closing = false;
          const blockers = err?.error?.blockers;
          Swal.fire('Cannot close Year 1', (blockers && blockers.length) ? blockers.join('<br>') : (err?.error?.message || 'Server error'), 'warning');
        }
      );
    });
  }
}
