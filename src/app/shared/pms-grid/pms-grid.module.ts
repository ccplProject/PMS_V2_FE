import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BwaysGridModule } from 'bways-grid';
// Activates the grid's Analytics side-bar (bar / line / pie / area charts of grouped & pivoted rows). Needs echarts + ngx-echarts.
import 'bways-grid/charts';
import { PmsGridComponent } from './pms-grid.component';

/** Import this module in a page module to use <pms-grid> (bways-grid with all its features) instead of the DataTables <table datatable>. */
@NgModule({
  declarations: [PmsGridComponent],
  imports: [CommonModule, BwaysGridModule],
  exports: [PmsGridComponent],
})
export class PmsGridModule { }
