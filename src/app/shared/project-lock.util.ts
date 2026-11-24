import * as moment from 'moment';
import Swal from 'sweetalert2';

/**
 * Checks if a project proposal has passed its allowable duration (year lock).
 * e.g., created on 01/04/2026 with 24 months duration -> expires after 31/03/2028.
 */
export function isProjectYearPassed(rawProject: any): boolean {
  if (!rawProject) return false;

  const project = rawProject.fellowTran || rawProject.itemTran || rawProject.proposal || rawProject;

  let endDate: moment.Moment = null;

  // 1. If PROJECT_END_DATE is present
  if (project.PROJECT_END_DATE) {
    let parsed = moment(project.PROJECT_END_DATE, ['DD/MM/YYYY', 'YYYY-MM-DD', 'DD-MM-YYYY', moment.ISO_8601]);
    if (!parsed.isValid()) {
      parsed = moment(new Date(project.PROJECT_END_DATE));
    }
    if (parsed.isValid()) {
      endDate = parsed.clone().endOf('day');
    }
  }

  // 2. If no valid PROJECT_END_DATE, compute from start date / creation date + duration
  if (!endDate) {
    const rawStart = project.PROJECT_START_DATE || project.SANCTION_DATE || project.SYSADD_DATETIME || project.TRAN_DATE;
    const durationMonths = Number(project.PROJECT_PERIOD) || 12;

    if (rawStart) {
      let parsedStart = moment(rawStart, ['DD/MM/YYYY', 'YYYY-MM-DD', 'DD-MM-YYYY', moment.ISO_8601]);
      if (!parsedStart.isValid()) {
        parsedStart = moment(new Date(rawStart));
      }
      if (parsedStart.isValid()) {
        endDate = parsedStart.clone().add(durationMonths, 'months').subtract(1, 'day').endOf('day');
      }
    }
  }

  if (!endDate) return false;

  return moment().isAfter(endDate);
}

/**
 * Checks if Year 1 duration (12 months) has passed or if 1st year is locked.
 */
export function isYearOnePassed(rawProject: any): boolean {
  if (!rawProject) return false;
  const project = rawProject.fellowTran || rawProject.itemTran || rawProject.proposal || rawProject;
  const rawStart = project.PROJECT_START_DATE || project.SANCTION_DATE || project.SYSADD_DATETIME || project.TRAN_DATE;
  if (!rawStart) return false;

  let parsedStart = moment(rawStart, ['DD/MM/YYYY', 'YYYY-MM-DD', 'DD-MM-YYYY', moment.ISO_8601]);
  if (!parsedStart.isValid()) {
    parsedStart = moment(new Date(rawStart));
  }
  if (!parsedStart.isValid()) return false;

  const yearOneEnd = parsedStart.clone().add(12, 'months').subtract(1, 'day').endOf('day');
  return moment().isAfter(yearOneEnd);
}

/**
 * Checks if Year 1 is locked due to 12 months completion or first installment clearance.
 */
export function isYearOneLocked(rawProject: any): boolean {
  if (!rawProject) return false;
  const project = rawProject.fellowTran || rawProject.itemTran || rawProject.proposal || rawProject;
  if (isYearOnePassed(project)) return true;
  // If payment received / first installment cleared and yearly progress submitted
  if (project.paymentTran && project.paymentTran.length > 0 && (project.PROJECT_YEAR > 1 || project.progressYearly?.length > 0)) {
    return true;
  }
  return false;
}

/**
 * Checks if a project is locked. If locked, alerts user and returns true.
 */
export function checkProjectYearLock(project: any, customMsg?: string): boolean {
  if (isProjectYearPassed(project)) {
    Swal.fire({
      icon: 'warning',
      title: 'प्रकल्प मुदत समाप्त',
      text: customMsg || 'प्रकल्पाची अधिकृत मुदत समाप्त झाली असल्यामुळे हा व्यवहार लॉक करण्यात आला आहे.',
      confirmButtonText: 'समजले',
      confirmButtonColor: '#d33'
    });
    return true;
  }
  return false;
}

/**
 * Calculates unspent balance carry-forward from Year 1 to Year 2.
 * E.g., Year 1 Sanctioned = 10,000, Exp = 8,000 -> Unspent = 2,000 carried forward to Year 2.
 */
export function calculateCarryForward(
  sanctionBudgets: any[],
  expenses: any[],
  itemHeadCode: number
): {
  year1Sanction: number;
  year1Spent: number;
  carryForwardAmount: number;
  year2Sanction: number;
  totalAvailableYear2: number;
} {
  const list = Array.isArray(sanctionBudgets) ? sanctionBudgets : [];
  const expList = Array.isArray(expenses) ? expenses : [];

  const y1Items = list.filter((b: any) =>
    Number(b.ITEM_HEAD_CODE) === Number(itemHeadCode) &&
    (String(b.YEAR) === '1' || String(b.YEAR) === '1st Year' || Number(b.PROJECT_YEAR) === 1)
  );
  const y2Items = list.filter((b: any) =>
    Number(b.ITEM_HEAD_CODE) === Number(itemHeadCode) &&
    (String(b.YEAR) === '2' || String(b.YEAR) === '2nd Year' || Number(b.PROJECT_YEAR) === 2)
  );

  const year1Sanction = y1Items.reduce((acc: number, cur: any) =>
    acc + Number(cur.ITEM_SANC_COST || cur.ITEM_COST || 0), 0);

  const year2Sanction = y2Items.reduce((acc: number, cur: any) =>
    acc + Number(cur.ITEM_SANC_COST || cur.ITEM_COST || 0), 0);

  const year1Spent = expList
    .filter((e: any) => Number(e.ITEM_HEAD_CODE) === Number(itemHeadCode) &&
      (String(e.YEAR) === '1' || Number(e.PROJECT_YEAR) === 1 || !e.YEAR))
    .reduce((acc: number, cur: any) =>
      acc + Number(cur.ITEM_COST || cur.APPROX_EXPENDITURE || 0), 0);

  const carryForwardAmount = Math.max(0, year1Sanction - year1Spent);
  const totalAvailableYear2 = year2Sanction + carryForwardAmount;

  return {
    year1Sanction,
    year1Spent,
    carryForwardAmount,
    year2Sanction,
    totalAvailableYear2
  };
}

