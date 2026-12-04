import moment from 'moment';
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

export interface BudgetSummaryResult {
  budgetHead: string;
  sanctionedAmount: number;
  receivedAmount: number;
}

/**
 * Resolves Budget Head, Sanctioned Amount, and Received Amount reliably
 * across both 1st/2nd year auto-synced proposals (YEAR: '1' / '2') and legacy financial-year records.
 */
export function resolveBudgetSummary(
  proposalData: any,
  targetHeadCode?: number,
  targetSubHeadCode?: number,
  targetYear?: number
): BudgetSummaryResult {
  const sanctionRows: any[] = Array.isArray(proposalData?.SanctionBudgetTran) ? proposalData.SanctionBudgetTran : [];
  const budgetHeadRows: any[] = Array.isArray(proposalData?.budgethead) ? proposalData.budgethead : [];
  const sancAmountRows: any[] = Array.isArray(proposalData?.sancamount) ? proposalData.sancamount : [];
  const paymentRows: any[] = Array.isArray(proposalData?.paymentTran) ? proposalData.paymentTran : [];

  const isRealCode = (v: any): boolean => {
    const s = String(v || '').trim();
    return !!s && s !== '-' && s !== '1';
  };
  const isNonRec = (t: any): boolean => /non[\s-]*rec/i.test(String(t || ''));
  const rowSanctionCost = (r: any): number =>
    Number(r?.ITEM_SANC_COST) || Number(r?.ITEM_COST) || Number(r?.ITEM_SANC_COST_TOTAL) || 0;

  let budgetHead = '';
  if (targetHeadCode != null) {
    const bhMatch = budgetHeadRows.find(
      b => Number(b?.ITEM_HEAD_CODE) === Number(targetHeadCode) && isRealCode(b?.BUDGET_HEAD)
    );
    if (bhMatch) {
      budgetHead = String(bhMatch.BUDGET_HEAD).trim();
    } else {
      const sbMatch = sanctionRows.find(
        b => Number(b?.ITEM_HEAD_CODE) === Number(targetHeadCode) && isRealCode(b?.BUDGET_HEAD)
      );
      if (sbMatch) budgetHead = String(sbMatch.BUDGET_HEAD).trim();
    }
  }
  if (!budgetHead) {
    const recBh =
      budgetHeadRows.find(b => !isNonRec(b?.ITEM_TYPE) && isRealCode(b?.BUDGET_HEAD)) ||
      sanctionRows.find(b => !isNonRec(b?.ITEM_TYPE) && isRealCode(b?.BUDGET_HEAD));
    const anyBh =
      recBh ||
      budgetHeadRows.find(b => isRealCode(b?.BUDGET_HEAD)) ||
      sanctionRows.find(b => isRealCode(b?.BUDGET_HEAD));
    budgetHead = anyBh ? String(anyBh.BUDGET_HEAD).trim() : 'A.2.P.51';
  }

  let matchedRows =
    targetHeadCode != null
      ? sanctionRows.filter(r => Number(r?.ITEM_HEAD_CODE) === Number(targetHeadCode))
      : [];
  if (targetSubHeadCode != null && matchedRows.length > 0) {
    const subMatches = matchedRows.filter(r => Number(r?.ITEM_SUB_HEAD_CODE) === Number(targetSubHeadCode));
    if (subMatches.length > 0) matchedRows = subMatches;
  }

  const activeYear = targetYear || Number(proposalData?.PROJECT_YEAR) || 1;
  const projectDurationYears = Math.ceil((Number(proposalData?.PROJECT_PERIOD) || 12) / 12);
  const isMultiYearProject = projectDurationYears > 1 || sanctionRows.some(r => {
    const y = String(r?.YEAR || r?.PROJECT_YEAR || '').trim();
    return y === '2' || y === '2nd Year';
  });

  if (isMultiYearProject && matchedRows.length > 0) {
    const yearMatches = matchedRows.filter(r => {
      const y = String(r?.YEAR || r?.PROJECT_YEAR || '').trim();
      return y === String(activeYear) || y === `${activeYear}st Year` || y === `${activeYear}nd Year` || y === `${activeYear}rd Year` || (!y && activeYear === 1);
    });
    matchedRows = yearMatches;
  }

  let sanctionedAmount = 0;
  if (matchedRows.length > 0) {
    sanctionedAmount = matchedRows.reduce((s, r) => s + rowSanctionCost(r), 0);
  } else {
    const recRows = sanctionRows.filter(r => !isNonRec(r?.ITEM_TYPE));
    const pool = recRows.length > 0 ? recRows : sanctionRows;
    sanctionedAmount = pool.reduce((s, r) => s + rowSanctionCost(r), 0);
    if (sanctionedAmount <= 0 && sancAmountRows.length > 0) {
      sanctionedAmount = sancAmountRows.reduce(
        (s, r) => s + (Number(r?.SANCTION_YEAR_AMOUNT) || Number(r?.TOTAL_SANCTION_AMT) || 0),
        0
      );
    }
    if (sanctionedAmount <= 0) {
      sanctionedAmount = Number(proposalData?.TRAN_AMOUNT || 0) || 0;
    }
  }

  const totalPayments = paymentRows.reduce((s, p) => s + (Number(p?.DEPOSIT_AMOUNT) || 0), 0);
  let receivedAmount = 0;
  if (totalPayments > 0) {
    receivedAmount = sanctionedAmount > 0 ? Math.min(sanctionedAmount, totalPayments) : 0;
  } else if (matchedRows.length > 0) {
    receivedAmount = matchedRows.reduce(
      (s, r) => s + (Number(r?.ITEM_SANC_COST || r?.ITEM_COST || 0) || 0),
      0
    );
  } else {
    receivedAmount = sanctionedAmount;
  }

  return { budgetHead, sanctionedAmount, receivedAmount };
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

  // NEW: once year 1 is closed the server has already added the carry-forward into the year-2 sanction row (ITEM_SANC_COST) and stored it in
  // CARRY_FORWARD. Adding "year1Sanction - year1Spent" again counted it twice (and ignored the real year-1 spending: the expense rows have no
  // head code): 35,000 (25,000 + 10,000 carry) + 25,000 = 60,000 shown instead of 35,000.
  const storedCarry = y2Items.reduce((acc: number, cur: any) => acc + Number(cur.CARRY_FORWARD || 0), 0);
  if (storedCarry > 0) {
    return { year1Sanction, year1Spent: Math.max(0, year1Sanction - storedCarry), carryForwardAmount: storedCarry, year2Sanction: Math.max(0, year2Sanction - storedCarry), totalAvailableYear2: year2Sanction };
  }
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

