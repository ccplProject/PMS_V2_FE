/**
 * Utility to calculate real-time proposal desk tracking and contact information
 * Flow: HOD -> Clerk -> Superintendent -> AR -> DR -> PVC -> VC -> Accounts
 */

export interface CashbookStageInfo {
  sanctionApproved: boolean;
  hasBankAccount: boolean;
  hasOpeningBudget: boolean;
  hasReceiptHead: boolean;
  hasReceiptPayment: boolean;
  isCashbookSubmitted: boolean;
  isSubmitted: boolean;
  activeStep: number; // 0 = waiting for Step 1, 1..4 = current pending Cash stage, 5 = all submitted
  statusTone: 'pending' | 'blue' | 'green';
  statusText: string;
  progressPercentage: number;
  bankName: string;
  budgetHeads: string[];
  receiptHeads: string[];
  receiptNo: string;
  receiptDate: string;
  totalDeposited: number;
  paymentCount: number;
}

export interface DeskInfo {
  deskTitle: string;        // e.g. "अधीक्षक (Superintendent)"
  deskRole: string;         // e.g. "C&U.D.S. / संशोधन विभाग"
  contactPerson: string;    // e.g. "अधीक्षक, संशोधन विभाग"
  contactPhone: string;     // e.g. "०२३१-२६०९०००"
  stageNumber: number;      // 1 to 7 (8 when fully sanctioned)
  statusTone: 'saffron' | 'green' | 'red' | 'blue';
  statusText: string;
  progressPercentage: number; // 0 to 100%
  cashbook?: CashbookStageInfo;
}

const UNIVERSITY_BANK_NAMES: Record<number, string> = {
  1001: 'The United Western Bank (S U CAMPUS)',
  1002: 'UCO BANK',
  1003: 'BANK OF MAHARASHTRA',
  1004: 'BANK OF INDIA',
  1005: 'Canara Bank',
  1006: 'STATE BANK OF INDIA',
  1007: 'Industrial Development Bank of India Ltd.',
  1008: 'BANK OF MAHARASHTRA (LAXMIPURI)',
  1009: 'THE UNITED WESTERN BANK (SHIVAJI CHOWK)',
  1010: 'GOVT. OF INDIA (SAVING BOND) (ICICI BANK)',
  1011: 'UNION BANK OF INDIA',
  1012: 'GOVT. OF INDIA (SAVING BOND) (IDBI BANK)',
  1013: 'BANK OF MAHARASHTRA (S U CAMPUS)',
  1014: 'CENTRAL BANK OF INDIA',
  1015: 'IDBI LTD., (EXT COUNTER)',
  1016: 'MAHARASHTRA KNOWLEDGE CORP. LTD. (SHARES)',
  1017: 'AXIS BANK',
  1018: 'ICICI BANK',
  1019: 'BANK OF BARODA',
  1020: 'HDFC BANK',
  1021: 'VIRTUAL BANK (PFMS) A/C 1',
  1022: 'VIRTUAL BANK PMUSHA',
  1023: 'PUNJAB NATIONAL BANK',
};

const isValidHeadValue = (v: any): boolean => {
  const s = String(v ?? '').trim();
  return !!s && s !== '-' && s.toLowerCase() !== 'null' && s.toLowerCase() !== 'undefined';
};

const formatShortDate = (raw: any): string => {
  if (!raw) return '';
  const s = String(raw).trim();
  if (/^\d{1,2}[\/\-]\d{1,2}[\/\-]\d{4}$/.test(s)) return s;
  const d = new Date(s);
  if (!isNaN(d.getTime())) {
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    return `${dd}/${mm}/${d.getFullYear()}`;
  }
  return s;
};

export function getCashbookStageInfo(r: any): CashbookStageInfo {
  const sanctionApproved = Number(r?.STATUS_CODE) === 1;
  const bankRows: any[] = Array.isArray(r?.budgetTran) ? r.budgetTran : [];
  const headRows: any[] = Array.isArray(r?.budgethead) ? r.budgethead : [];
  const paymentRows: any[] = Array.isArray(r?.paymentTran) ? r.paymentTran : [];

  const validBankRow = bankRows.find(b => Number(b?.BANK_CODE) > 0 || Number(b?.BANK_BRANCH_ID) > 0);
  const hasBankAccount = !!validBankRow;

  const budgetHeads = Array.from(
    new Set(headRows.map(h => String(h?.BUDGET_HEAD ?? '').trim()).filter(isValidHeadValue))
  );
  const receiptHeads = Array.from(
    new Set(headRows.map(h => String(h?.RECEIPT_HEAD ?? '').trim()).filter(isValidHeadValue))
  );

  const hasOpeningBudget = budgetHeads.length > 0;
  const hasReceiptHead = receiptHeads.length > 0;

  const parseNum = (v: any) => {
    const n = Number(String(v ?? '0').replace(/,/g, ''));
    return isFinite(n) ? n : 0;
  };
  const validPayments = paymentRows.filter(p =>
    parseNum(p?.DEPOSIT_AMOUNT) > 0 || !!String(p?.RECEIPT_NO ?? '').trim() || !!String(p?.RECEIPT_ATTACHMENT ?? '').trim()
  );
  const hasReceiptPayment = validPayments.length > 0;
  const latestPayment = [...validPayments].sort((a, b) => Number(b?.CODE || 0) - Number(a?.CODE || 0))[0] || null;
  const totalDeposited = validPayments.reduce((sum, p) => sum + parseNum(p?.DEPOSIT_AMOUNT), 0);
  const receiptNo = latestPayment?.RECEIPT_NO != null ? String(latestPayment.RECEIPT_NO).trim() : '';
  const receiptDate = formatShortDate(latestPayment?.RECEIPT_DATE || latestPayment?.DATE || latestPayment?.SYSADD_DATETIME);

  const isCashbookSubmitted = sanctionApproved && hasBankAccount && hasOpeningBudget && hasReceiptHead;
  const isSubmitted = isCashbookSubmitted && hasReceiptPayment;

  const bankCode = Number(validBankRow?.BANK_CODE || 0);
  const bankName = bankCode ? (UNIVERSITY_BANK_NAMES[bankCode] || `Bank #${bankCode}`) : '';

  if (!sanctionApproved) {
    return {
      sanctionApproved: false,
      hasBankAccount: false,
      hasOpeningBudget: false,
      hasReceiptHead: false,
      hasReceiptPayment: false,
      isCashbookSubmitted: false,
      isSubmitted: false,
      activeStep: 0,
      statusTone: 'pending',
      statusText: 'टप्पा १ (मंजुरी) पूर्ण झाल्यावर कॅश प्रक्रिया सुरू होईल',
      progressPercentage: 0,
      bankName: '',
      budgetHeads: [],
      receiptHeads: [],
      receiptNo: '',
      receiptDate: '',
      totalDeposited: 0,
      paymentCount: 0
    };
  }

  if (isSubmitted) {
    return {
      sanctionApproved: true,
      hasBankAccount: true,
      hasOpeningBudget: true,
      hasReceiptHead: true,
      hasReceiptPayment: true,
      isCashbookSubmitted: true,
      isSubmitted: true,
      activeStep: 5,
      statusTone: 'green',
      statusText: 'कॅश व कॅशबुक सबमिट पूर्ण (100%)',
      progressPercentage: 100,
      bankName,
      budgetHeads,
      receiptHeads,
      receiptNo,
      receiptDate,
      totalDeposited,
      paymentCount: validPayments.length
    };
  }

  const completedCount =
    (hasBankAccount ? 1 : 0) +
    (hasOpeningBudget ? 1 : 0) +
    (hasReceiptHead ? 1 : 0) +
    (hasReceiptPayment ? 1 : 0);
  const progressPercentage = Math.round((completedCount / 4) * 100);
  const activeStep = !hasBankAccount ? 1 : !hasOpeningBudget ? 2 : !hasReceiptHead ? 3 : 4;

  return {
    sanctionApproved: true,
    hasBankAccount,
    hasOpeningBudget,
    hasReceiptHead,
    hasReceiptPayment,
    isCashbookSubmitted,
    isSubmitted: false,
    activeStep,
    statusTone: 'blue',
    statusText: isCashbookSubmitted
      ? '75% पूर्ण • कॅश विभाग (पावती व जमा रक्कम) प्रलंबित'
      : completedCount > 0
        ? `${progressPercentage}% पूर्ण (${completedCount}/4 टप्पे)`
        : 'कॅशबुक विभागाकडे प्रलंबित (Bank, Budget & Receipt Head)',
    progressPercentage,
    bankName,
    budgetHeads,
    receiptHeads,
    receiptNo,
    receiptDate,
    totalDeposited,
    paymentCount: validPayments.length
  };
}

export interface ApprovalStageDef {
  step: number;
  title: string;
  marathi: string;
}

export const ALL_APPROVAL_STAGES: ApprovalStageDef[] = [
  { step: 1, title: 'HOD', marathi: 'विभागप्रमुख' },
  { step: 2, title: 'Clerk', marathi: 'लिपीक' },
  { step: 3, title: 'Superintendent', marathi: 'अधीक्षक' },
  { step: 4, title: 'AR', marathi: 'सहाय्यक कुलसचिव' },
  { step: 5, title: 'DR', marathi: 'उपकुलसचिव' },
  { step: 6, title: 'PVC', marathi: 'मा. प्र-कुलगुरू' },
  { step: 7, title: 'VC', marathi: 'मा. कुलगुरू' },
];

export function getTrackingStagesForProposal(r: any): ApprovalStageDef[] {
  const rawLast = Number(r?.APPROVED_LAST_PRIORITY || 0);
  // Map priority 9..13 -> step 3..7. Show all 7 stages until Superintendent selects last approval priority.
  let maxStep = rawLast >= 9 && rawLast <= 13 ? rawLast - 6 : 7;
  const chList = Array.isArray(r?.channel) ? r.channel : [];
  for (const ch of chList) {
    const p = Number(ch?.Priority || 0);
    if (p >= 9 && p <= 13 && (p - 6) > maxStep) {
      maxStep = p - 6;
    }
  }
  return ALL_APPROVAL_STAGES.filter(s => s.step <= maxStep);
}

const CHANNEL_STAGE_META: Record<number, {
  stageNumber: number;
  deskTitle: string;
  deskRole: string;
  marathiActor: string;
  enRole: string;
  phone: string;
}> = {
  9: {
    stageNumber: 3,
    deskTitle: 'अधीक्षक (Superintendent)',
    deskRole: 'महाविद्यालय व विद्यापीठ विकास विभाग (C&U.D.S.)',
    marathiActor: 'अधीक्षकांनी',
    enRole: 'Superintendent',
    phone: '०२३१-२६०९०००',
  },
  10: {
    stageNumber: 4,
    deskTitle: 'सहाय्यक कुलसचिव (Assistant Registrar - AR)',
    deskRole: 'संशोधन व अनुदान कक्ष',
    marathiActor: 'सहाय्यक कुलसचिवांनी',
    enRole: 'Assistant Registrar',
    phone: '०२३१-२६०९०००',
  },
  11: {
    stageNumber: 5,
    deskTitle: 'उपकुलसचिव (Deputy Registrar - DR)',
    deskRole: 'महाविद्यालय व विद्यापीठ विकास विभाग (C&U.D.S.)',
    marathiActor: 'उपकुलसचिवांनी',
    enRole: 'Deputy Registrar',
    phone: '०२३१-२६०९००० (Ext. 3190)',
  },
  12: {
    stageNumber: 6,
    deskTitle: 'माननीय प्र-कुलगुरू (Pro-Vice Chancellor - PVC)',
    deskRole: 'प्र-कुलगुरू सचिवालय',
    marathiActor: 'मा. प्र-कुलगुरूंनी',
    enRole: 'Pro-Vice Chancellor',
    phone: '०२३१-२६०९००२',
  },
  13: {
    stageNumber: 7,
    deskTitle: 'माननीय कुलगुरू (Vice Chancellor - VC)',
    deskRole: 'कुलगुरू सचिवालय',
    marathiActor: 'मा. कुलगुरूंनी',
    enRole: 'Vice-Chancellor',
    phone: '०२३१-२६०९००१',
  },
};

export function getCurrentDeskInfo(r: any): DeskInfo {
  if (!r) {
    return {
      deskTitle: '-',
      deskRole: '-',
      contactPerson: '-',
      contactPhone: '-',
      stageNumber: 0,
      statusTone: 'saffron',
      statusText: 'Inprocess',
      progressPercentage: 0
    };
  }

  const channelList = Array.isArray(r.channel) ? r.channel : [];

  // 1. Rejected checks (check HOD, then active Channel desk 9..13 when STATUS_CODE == 2, then Clerk)
  if (r.HOD_APPROVAL === 2) {
    return {
      deskTitle: 'विभागप्रमुख (HOD)',
      deskRole: 'संबंधित पदव्युत्तर अधिविभाग',
      contactPerson: (r.department?.NAME || 'विभाग') + ' विभागप्रमुख',
      contactPhone: 'विभागीय कार्यालय',
      stageNumber: 1,
      statusTone: 'red',
      statusText: 'विभागप्रमुखांकडून नाकारले (Rejected by HOD)',
      progressPercentage: 0
    };
  }

  if (Number(r.STATUS_CODE) === 2) {
    const channelRejects = channelList
      .filter((ch: any) => Number(ch.STATUS_CODE) === 2)
      .sort((a: any, b: any) => Number(b.CODE || 0) - Number(a.CODE || 0));
    const rejectedCh = channelRejects[0];
    const meta = rejectedCh ? CHANNEL_STAGE_META[Number(rejectedCh.Priority)] : null;
    if (meta) {
      const remark = rejectedCh.CHANN_COMMENT ? ` (${rejectedCh.CHANN_COMMENT})` : '';
      return {
        deskTitle: meta.deskTitle,
        deskRole: meta.deskRole,
        contactPerson: rejectedCh.EMP_NAME || meta.deskTitle,
        contactPhone: meta.phone,
        stageNumber: meta.stageNumber,
        statusTone: 'red',
        statusText: `${meta.marathiActor} नाकारले (Rejected by ${rejectedCh.EMP_ROLE_NAME || meta.enRole})${remark}`,
        progressPercentage: 0
      };
    }
  }

  if (r.CHANNEL_APPROVAL_ALLOCATION === 2 && Number(r.STATUS_CODE) !== 2) {
    return {
      deskTitle: 'लिपीक / टेबल (Clerk)',
      deskRole: 'संशोधन प्रस्ताव छाननी टेबल',
      contactPerson: 'विभागीय लिपीक',
      contactPhone: 'विभागीय कार्यालय',
      stageNumber: 2,
      statusTone: 'red',
      statusText: 'लिपीक स्तरावर नाकारले (Rejected by Clerk)',
      progressPercentage: 0
    };
  }

  if (Number(r.STATUS_CODE) === 2) {
    return {
      deskTitle: 'चॅनेल कमिटी',
      deskRole: 'विद्यापीठ प्रशासन',
      contactPerson: 'C&U.D.S. विभाग',
      contactPhone: '०२३१-२६०९०००',
      stageNumber: 3,
      statusTone: 'red',
      statusText: 'प्रस्ताव नामंजूर (Rejected by Channel)',
      progressPercentage: 0
    };
  }

  // 2. Final Approval (Step 1 complete)
  if (Number(r.STATUS_CODE) === 1) {
    const cashbook = getCashbookStageInfo(r);
    return {
      deskTitle: 'फायनान्स व कॅशबुक विभाग',
      deskRole: 'निधी वितरण व बँक खाते वाटप',
      contactPerson: 'कॅशबुक / लेखा विभाग (CashBook Section)',
      contactPhone: '०२३१-२६०९१४५',
      stageNumber: 8,
      statusTone: 'green',
      statusText: 'अंतिम मंजूर (Approved - Sent to Finance)',
      progressPercentage: 100,
      cashbook
    };
  }

  const maxStep = getTrackingStagesForProposal(r).length || 7;
  const pctForStage = (st: number) =>
    st >= maxStep ? 95 : Math.min(90, Math.max(15, Math.round((st / maxStep) * 90)));

  // 3. Pending at HOD
  if (!r.HOD_APPROVAL || r.HOD_APPROVAL === 0) {
    return {
      deskTitle: 'विभागप्रमुख (Department HOD)',
      deskRole: r.department?.NAME || 'विभागीय कार्यालय',
      contactPerson: (r.department?.NAME || 'आपले') + ' विभागप्रमुख',
      contactPhone: 'विभागीय कार्यालय',
      stageNumber: 1,
      statusTone: 'saffron',
      statusText: 'विभागप्रमुखांच्या मान्यतेसाठी प्रलंबित',
      progressPercentage: pctForStage(1)
    };
  }

  // 4. Pending at Clerk / Table
  if (!r.CHANNEL_APPROVAL_ALLOCATION || r.CHANNEL_APPROVAL_ALLOCATION === 0) {
    return {
      deskTitle: 'लिपीक / टेबल (Clerk)',
      deskRole: 'संशोधन छाननी टेबल',
      contactPerson: 'विभागीय लिपीक / संशोधन टेबल',
      contactPhone: 'विभागीय कार्यालय',
      stageNumber: 2,
      statusTone: 'saffron',
      statusText: 'लिपीक पडताळणीसाठी प्रलंबित',
      progressPercentage: pctForStage(2)
    };
  }

  // 5. In Channel (Priority 9 to 13) - evaluate from latest chronological channel entry
  const sortedChannel = [...channelList].sort((a: any, b: any) => Number(a.CODE || 0) - Number(b.CODE || 0));
  const lastChannel = sortedChannel[sortedChannel.length - 1];
  const maxPriority = (lastChannel && Number(lastChannel.STATUS_CODE) === 1) ? Number(lastChannel.Priority) : 0;

  if (maxPriority < 9) {
    return {
      deskTitle: 'अधीक्षक (Superintendent)',
      deskRole: 'महाविद्यालय व विद्यापीठ विकास विभाग (C&U.D.S.)',
      contactPerson: 'अधीक्षक, संशोधन विभाग',
      contactPhone: '०२३१-२६०९०००',
      stageNumber: 3,
      statusTone: 'saffron',
      statusText: 'अधीक्षक मान्यतेसाठी प्रलंबित',
      progressPercentage: pctForStage(3)
    };
  } else if (maxPriority === 9) {
    return {
      deskTitle: 'सहाय्यक कुलसचिव (Assistant Registrar - AR)',
      deskRole: 'संशोधन व अनुदान कक्ष',
      contactPerson: 'सहाय्यक कुलसचिव (AR)',
      contactPhone: '०२३१-२६०९०००',
      stageNumber: 4,
      statusTone: 'saffron',
      statusText: 'सहाय्यक कुलसचिव मान्यतेसाठी प्रलंबित',
      progressPercentage: pctForStage(4)
    };
  } else if (maxPriority === 10) {
    return {
      deskTitle: 'उपकुलसचिव (Deputy Registrar - DR)',
      deskRole: 'महाविद्यालय व विद्यापीठ विकास विभाग (C&U.D.S.)',
      contactPerson: 'उपकुलसचिव (DR), C&U.D.S.',
      contactPhone: '०२३१-२६०९००० (Ext. 3190)',
      stageNumber: 5,
      statusTone: 'saffron',
      statusText: 'उपकुलसचिव मान्यतेसाठी प्रलंबित',
      progressPercentage: pctForStage(5)
    };
  } else if (maxPriority === 11) {
    return {
      deskTitle: 'माननीय प्र-कुलगुरू (Pro-Vice Chancellor - PVC)',
      deskRole: 'प्र-कुलगुरू सचिवालय',
      contactPerson: 'मा. प्र-कुलगुरू कार्यालय',
      contactPhone: '०२३१-२६०९००२',
      stageNumber: 6,
      statusTone: 'saffron',
      statusText: 'मा. प्र-कुलगुरू मान्यतेसाठी प्रलंबित',
      progressPercentage: pctForStage(6)
    };
  } else if (maxPriority === 12) {
    return {
      deskTitle: 'माननीय कुलगुरू (Vice Chancellor - VC)',
      deskRole: 'कुलगुरू सचिवालय',
      contactPerson: 'मा. कुलगुरू कार्यालय',
      contactPhone: '०२३१-२६०९००१',
      stageNumber: 7,
      statusTone: 'saffron',
      statusText: 'मा. कुलगुरू अंतिम स्वाक्षरीसाठी प्रलंबित',
      progressPercentage: pctForStage(7)
    };
  }

  return {
    deskTitle: 'प्रशासन चॅनेल',
    deskRole: 'C&U.D.S. विभाग',
    contactPerson: 'संशोधन कक्ष',
    contactPhone: '०२३१-२६०९०००',
    stageNumber: 3,
    statusTone: 'saffron',
    statusText: 'चॅनेल मान्यतेत',
    progressPercentage: 50
  };
}

export type FlowchartStepState = 'completed' | 'active' | 'pending' | 'rejected' | 'skipped';

export interface FlowchartStepInfo {
  step: number;
  phase: 1 | 2 | 3 | 4;
  actor: string;
  title: string;
  marathiTitle: string;
  state: FlowchartStepState;
  statusBadge: string;
  detailText: string;
  subTags?: { label: string; tone: 'green' | 'blue' | 'amber' | 'red' | 'gray' }[];
  actionRoute?: string;
}

export interface FlowchartFinancialSummary {
  expectedYears: number;
  durationMonths: number;
  totalSanctioned: number;
  totalReceived: number;
  totalExpenditure: number;
  unspentBalance: number;
  year1Sanction: number;
  year1Received: number;
  year1Spent: number;
  year1Unspent: number;
  year1Locked: boolean;
  year2Sanction: number;
  year2Received: number;
  year2Spent: number;
  year2Available: number;
}

export interface RequestStage {
  label: string;
  state: 'completed' | 'active' | 'pending' | 'rejected';
  note?: string;
}

/** One Travel / Item Purchase request with its permission stage and (if any) actual bill stage. */
export interface RequestStatusRow {
  /** Step-wise flow: PI -> HOD -> Table -> channel desks -> final approval -> bills (PI -> HOD -> Finance). */
  stages: RequestStage[];
  kind: 'ITEM' | 'TRAVEL';
  code: number;
  year: number;
  title: string;
  amount: number;
  permissionText: string;
  permissionTone: 'green' | 'blue' | 'amber' | 'red' | 'gray';
  billText: string;
  billTone: 'green' | 'blue' | 'amber' | 'red' | 'gray';
}

export interface FlowchartProgressSummary {
  requests: RequestStatusRow[];
  steps: FlowchartStepInfo[];
  phases: { phase: 1 | 2 | 3 | 4; title: string; subtitle: string; steps: FlowchartStepInfo[] }[];
  completedCount: number;
  applicableCount: number;
  overallPercentage: number;
  lifecyclePhaseKey: 'APPROVAL' | 'CASHBOOK' | 'YEAR1' | 'YEAR2' | 'READY' | 'COMPLETED' | 'REJECTED';
  currentStepTitle: string;
  deskInfo: DeskInfo;
  cashbookInfo: CashbookStageInfo;
  financial: FlowchartFinancialSummary;
  checklist: { key: string; label: string; done: boolean; detail: string }[];
  payments: any[];
  ucSummary: {
    hasUcContent: boolean;
    hasExpContent: boolean;
    firstUcPdf: string | null;
    firstExpPdf: string | null;
    secondUcPdf: string | null;
    secondExpPdf: string | null;
  };
  finalReports: any[];
  finalAttachments: any[];
  yearlyAttachments: any[];
}

const PRIORITY_NAMES: Record<number, string> = {
  9: 'Superintendent (9)',
  10: 'AR (10)',
  11: 'DR (11)',
  12: 'PVC (12)',
  13: 'VC (13)',
};

const parseFlexDateMs = (raw: any): number | null => {
  if (!raw) return null;
  if (raw instanceof Date) return isNaN(raw.getTime()) ? null : raw.getTime();
  const s = String(raw).trim();
  if (!s) return null;
  const ddmmyyyy = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);
  if (ddmmyyyy) {
    const d = new Date(Number(ddmmyyyy[3]), Number(ddmmyyyy[2]) - 1, Number(ddmmyyyy[1]));
    return isNaN(d.getTime()) ? null : d.getTime();
  }
  const parsed = new Date(s);
  return isNaN(parsed.getTime()) ? null : parsed.getTime();
};

const parseNum = (v: any): number => {
  const n = Number(String(v ?? '0').replace(/,/g, ''));
  return Number.isFinite(n) ? n : 0;
};

const fmtRs = (v: number): string =>
  '₹ ' + parseNum(v).toLocaleString('en-IN', { maximumFractionDigits: 2 });

/**
 * Computes all 16 steps matching the full end-to-end PMS project lifecycle flowchart.
 */
export function getProjectFlowchartProgress(r: any): FlowchartProgressSummary {
  const deskInfo = getCurrentDeskInfo(r);
  const cashbookInfo = getCashbookStageInfo(r);
  const approvalStages = getTrackingStagesForProposal(r);
  const readiness = r?.readiness || {};

  const proposedRows: any[] = Array.isArray(r?.proposedBudget) ? r.proposedBudget : [];
  const sanctionRows: any[] = Array.isArray(r?.SanctionBudgetTran) ? r.SanctionBudgetTran : [];
  const sancAmtRows: any[] = Array.isArray(r?.sancamount) ? r.sancamount : [];
  const fundingRows: any[] = Array.isArray(r?.fundingAgency) ? r.fundingAgency : [];
  const payments: any[] = [...(Array.isArray(r?.paymentTran) ? r.paymentTran : [])]
    .sort((a, b) => Number(a?.CODE || 0) - Number(b?.CODE || 0));

  const travelPlans: any[] = Array.isArray(r?.travelNameTran) ? r.travelNameTran : [];
  const itemRequests: any[] = Array.isArray(r?.itemTran) ? r.itemTran : [];
  const travelBills: any[] = Array.isArray(r?.estTravelTranNo) ? r.estTravelTranNo : [];
  const itemBills: any[] = Array.isArray(r?.ItemPurTranNo) ? r.ItemPurTranNo : [];
  const sixMonthReports: any[] = Array.isArray(r?.sixMonthTran) ? r.sixMonthTran : [];
  const midTermReports: any[] = Array.isArray(r?.midTermTran) ? r.midTermTran : [];
  const yearlyReports: any[] = [...(Array.isArray(r?.yearReportTran) ? r.yearReportTran : [])]
    .sort((a, b) => Number(a?.CODE || 0) - Number(b?.CODE || 0));
  const yearlyAttachments: any[] = Array.isArray(r?.yearReportAttachTran) ? r.yearReportAttachTran : [];
  const finalReports: any[] = Array.isArray(r?.finalReportTran) ? r.finalReportTran : [];
  const finalAttachments: any[] = Array.isArray(r?.finalReportAttachTran) ? r.finalReportAttachTran : [];

  const ucSummary = {
    hasUcContent: !!r?.ucSummary?.hasUcContent,
    hasExpContent: !!r?.ucSummary?.hasExpContent,
    firstUcPdf: r?.ucSummary?.firstUcPdf || null,
    firstExpPdf: r?.ucSummary?.firstExpPdf || null,
    secondUcPdf: r?.ucSummary?.secondUcPdf || null,
    secondExpPdf: r?.ucSummary?.secondExpPdf || null,
  };

  const detectRowYear = (row: any): number => {
    const pYr = Number(row?.PROJECT_YEAR);
    if (pYr >= 1 && pYr <= 5) return pYr;
    const rawYr = String(row?.YEAR || '').trim();
    if (/^\d+$/.test(rawYr)) {
      const n = Number(rawYr);
      if (n >= 1 && n <= 5) return n;
    }
    return 1;
  };

  const durationMonths = parseNum(r?.PROJECT_PERIOD) || 12;
  const maxRowYear = Math.max(
    1,
    ...proposedRows.map(detectRowYear),
    ...sanctionRows.map(detectRowYear),
    ...sancAmtRows.map(detectRowYear)
  );
  const expectedYears = Number(readiness.expectedYears || Math.max(1, maxRowYear, Math.ceil(durationMonths / 12)));

  const year1SanctionRaw = readiness.year1SanctionBudget != null
    ? parseNum(readiness.year1SanctionBudget)
    : sanctionRows.filter(x => detectRowYear(x) === 1).reduce((s, x) => s + parseNum(x.ITEM_SANC_COST || x.ITEM_COST), 0);
  const year2Sanction = readiness.year2SanctionBudget != null
    ? parseNum(readiness.year2SanctionBudget)
    // NEW: without the carry-forward already added into the year-2 row when year 1 was closed (it is added again as year-1 unspent)
    : sanctionRows.filter(x => detectRowYear(x) >= 2).reduce((s, x) => s + Math.max(0, parseNum(x.ITEM_SANC_COST || x.ITEM_COST) - parseNum(x.CARRY_FORWARD)), 0);

  const sumYearAmt = sancAmtRows.reduce((s, x) => s + parseNum(x.SANCTION_YEAR_AMOUNT), 0);
  const maxTotAmt = sancAmtRows.reduce((m, x) => Math.max(m, parseNum(x.TOTAL_SANCTION_AMT)), 0);
  const budTotAmt = sanctionRows.reduce((s, x) => s + parseNum(x.ITEM_SANC_COST || x.ITEM_COST), 0);
  const propTotAmt = proposedRows.reduce((s, x) => s + parseNum(x.ITEM_COST), 0);
  const totalSanctioned = parseNum(readiness.totalSanctioned) || Math.max(sumYearAmt, maxTotAmt) || budTotAmt || propTotAmt || parseNum(r?.TRAN_AMOUNT);
  const year1Sanction = year1SanctionRaw > 0 ? year1SanctionRaw : (expectedYears === 1 ? totalSanctioned : Math.max(0, totalSanctioned - year2Sanction));

  const installment1 = payments[0] || null;
  const installment2 = expectedYears >= 2 && payments.length >= 2 ? payments[1] : null;
  const year1Received = installment1 ? parseNum(installment1.DEPOSIT_AMOUNT) : 0;
  const year2Received = payments.slice(1).reduce((s, p) => s + parseNum(p.DEPOSIT_AMOUNT), 0);
  const totalReceived = payments.reduce((s, p) => s + parseNum(p.DEPOSIT_AMOUNT), 0);

  // Split Yearly Reports into Year 1 & Year 2
  const year1Reports = yearlyReports.filter((rep, idx) =>
    Number(rep?.PROJECT_YEAR || 0) === 1 || (!rep?.PROJECT_YEAR && idx === 0)
  );
  const year2Reports = yearlyReports.filter((rep, idx) =>
    Number(rep?.PROJECT_YEAR || 0) >= 2 || (!rep?.PROJECT_YEAR && idx > 0)
  );

  // Determine transition boundary from Year 1 to Year 2
  const startMs = parseFlexDateMs(r?.PROJECT_START_DATE || r?.SANCTION_DATE || r?.SYSADD_DATETIME);
  const yearOneDurationPassed = startMs !== null ? Date.now() > (startMs + 365 * 86400000) : false;
  const boundaryCandidates = [
    parseFlexDateMs(installment2?.SYSADD_DATETIME),
    parseFlexDateMs(r?.secondYearFunding?.SYSADD_DATETIME),
    parseFlexDateMs(year1Reports[0]?.SYSADD_DATETIME || year1Reports[0]?.DATE),
  ].filter((ms): ms is number => ms !== null);
  const boundaryMs = boundaryCandidates.length ? Math.min(...boundaryCandidates) : (startMs !== null ? startMs + 365 * 86400000 : null);
  const year2Started = expectedYears >= 2 && (Number(r?.PROJECT_YEAR || 1) >= 2 || !!installment2 || year1Reports.length > 0 || !!r?.secondYearFunding);

  const isYear2Record = (rec: any): boolean => {
    if (expectedYears < 2 || !year2Started) return false;
    if (Number(rec?.PROJECT_YEAR || 0) >= 2) return true;
    const ms = parseFlexDateMs(rec?.SYSADD_DATETIME || rec?.DATE);
    if (ms !== null && boundaryMs !== null && ms > boundaryMs) return true;
    return false;
  };

  const y1TravelPlans = travelPlans.filter(x => !isYear2Record(x));
  const y2TravelPlans = travelPlans.filter(isYear2Record);
  const y1ItemReqs = itemRequests.filter(x => !isYear2Record(x));
  const y2ItemReqs = itemRequests.filter(isYear2Record);
  const y1TravelBills = travelBills.filter(x => !isYear2Record(x));
  const y2TravelBills = travelBills.filter(isYear2Record);
  const y1ItemBills = itemBills.filter(x => !isYear2Record(x));
  const y2ItemBills = itemBills.filter(isYear2Record);

  const approvedTravelExp = (arr: any[]) =>
    arr.filter(b => Number(b?.IS_APPROVED_FINANCE) === 1).reduce((s, b) => s + parseNum(b?.ACTUAL_EXPENDITURE), 0);
  const approvedItemExp = (arr: any[]) =>
    arr.filter(b => Number(b?.IS_APPROVED_FINANCE) === 1).reduce((s, b) => s + parseNum(b?.ITEM_COST), 0);

  const year1Spent = approvedTravelExp(y1TravelBills) + approvedItemExp(y1ItemBills);
  const year2Spent = approvedTravelExp(y2TravelBills) + approvedItemExp(y2ItemBills);
  const totalExpenditure = year1Spent + year2Spent;
  const unspentBalance = Math.max(0, totalReceived - totalExpenditure);

  const year1BaseFund = year1Received > 0 ? year1Received : year1Sanction;
  const year1Unspent = Math.max(0, year1BaseFund - year1Spent);
  const year2Available = year2Sanction + year1Unspent;
  const year1Locked =
    Number(r?.PROJECT_YEAR || 1) >= 2 ||
    yearOneDurationPassed ||
    (payments.length > 0 && year1Reports.length > 0) ||
    Number(r?.PROJECT_COMPLETION_STATUS) === 1;

  // Fallback readiness checklist if not attached from backend
  const proposalApproved = Number(r?.STATUS_CODE) === 1;
  const sanctionApproved =
    Number(r?.FUNDING_AGENCY_STATUS) === 1 &&
    sanctionRows.length > 0 &&
    sanctionRows.every(
      (s: any) =>
        Number(s.STATUS_CODE) === 1 ||
        (Number(s.HOD_APPROVAL) === 1 && Number(s.DEPARTMENT_APPROVAL) === 1 && Number(s.TABLE_APPROVAL) === 1)
    );
  const budgetHeadMapped = (r?.budgethead || []).length > 0 && (r?.budgetTran || []).length > 0;
  const paymentsCompleted =
    payments.length > 0 &&
    (totalSanctioned > 0 ? totalReceived + 0.01 >= totalSanctioned : payments.length >= expectedYears);

  const pendingItemReqsAll = itemRequests.filter(x => Number(x?.STATUS_CODE) === 0).length;
  const pendingTravelAll = travelPlans.filter(x => Number(x?.STATUS_CODE) === 0 && Number(x?.HOD_APPROVAL) !== 2).length;
  const pendingItemBillsAll = itemBills.filter(b => Number(b?.IS_APPROVED_FINANCE) !== 1 && Number(b?.IS_APPROVED_FINANCE) !== 2).length;
  const pendingTravelBillsAll = travelBills.filter(b => Number(b?.IS_APPROVED_FINANCE) !== 1 && Number(b?.IS_APPROVED_FINANCE) !== 2).length;
  const pendingWorkAll = pendingItemReqsAll + pendingTravelAll + pendingItemBillsAll + pendingTravelBillsAll;
  const permissionsAndBillsSettled = pendingWorkAll === 0;
  const yearlyReportsCompleted =
    expectedYears >= 2
      ? yearlyReports.length >= expectedYears || yearlyReports.some(rep => Number(rep?.PROJECT_YEAR) >= expectedYears)
      : yearlyReports.length >= 1;

  const checklist: { key: string; label: string; done: boolean; detail: string }[] = Array.isArray(readiness.checklist)
    ? readiness.checklist
    : [
        { key: 'proposalApproved', label: 'प्रस्ताव व चॅनेल अंतिम मंजुरी', done: proposalApproved, detail: proposalApproved ? 'मंजूर' : 'प्रलंबित' },
        { key: 'sanctionApproved', label: 'सँक्शन व बजेट मंजुरी', done: sanctionApproved, detail: sanctionApproved ? `मंजूर (${sanctionRows.length})` : 'अपूर्ण' },
        { key: 'budgetHeadMapped', label: 'कॅशबुक बजेट हेड व बँक मॅपिंग', done: budgetHeadMapped, detail: budgetHeadMapped ? 'पूर्ण' : 'बाकी' },
        { key: 'paymentsCompleted', label: 'संपूर्ण अनुदान प्राप्ती', done: paymentsCompleted, detail: `${fmtRs(totalReceived)} / ${fmtRs(totalSanctioned)}` },
        { key: 'permissionsAndBillsSettled', label: 'सर्व परवानग्या व बिले निकाली', done: permissionsAndBillsSettled, detail: permissionsAndBillsSettled ? 'सर्व निकाली' : `${pendingWorkAll} प्रलंबित` },
        { key: 'yearlyReportsCompleted', label: 'वार्षिक प्रगती अहवाल', done: yearlyReportsCompleted, detail: `${yearlyReports.length}/${expectedYears} सादर` },
      ];

  const isEligibleForFinalReport = readiness.isEligibleForFinalReport ?? checklist.every(c => c.done);
  const alreadyCompleted = Number(r?.PROJECT_COMPLETION_STATUS) === 1 || finalReports.length > 0;

  // Evaluate rejection state
  const rejectedAtHod = Number(r?.HOD_APPROVAL) === 2;
  const rejectedAtClerk = Number(r?.CHANNEL_APPROVAL_ALLOCATION) === 2 && Number(r?.STATUS_CODE) !== 2;
  const rejectedAtChannel = Number(r?.STATUS_CODE) === 2;
  const latestRejectedPriority = rejectedAtChannel
    ? Number(
        [...(Array.isArray(r?.channel) ? r.channel : [])]
          .filter(c => Number(c?.STATUS_CODE) === 2)
          .sort((a, b) => Number(b?.CODE || 0) - Number(a?.CODE || 0))[0]?.Priority || 9
      )
    : 0;
  const rejectedAtSup = rejectedAtChannel && latestRejectedPriority === 9;
  const rejectedAtHigherChannel = rejectedAtChannel && latestRejectedPriority >= 10;
  const isRejectedAny = rejectedAtHod || rejectedAtClerk || rejectedAtChannel;

  // Step 1: PI Proposal
  const y1PropCount = proposedRows.filter(x => detectRowYear(x) === 1).length;
  const y2PropCount = proposedRows.filter(x => detectRowYear(x) >= 2).length;
  const step1: FlowchartStepInfo = {
    step: 1,
    phase: 1,
    actor: 'PI (Role 4)',
    title: 'New Proposal (Sanction Letter + 1st & 2nd Year Budget)',
    marathiTitle: 'नवीन प्रस्ताव (Sanction Letter + १ ले व २ रे वर्ष बजेट)',
    state: 'completed',
    statusBadge: 'सादर (Submitted)',
    detailText: `प्रस्तावित: ${fmtRs(parseNum(r?.TRAN_AMOUNT) || propTotAmt)} • ${durationMonths} महिने (${y1PropCount} Y1${y2PropCount ? `, ${y2PropCount} Y2` : ''} बाबी)`,
  };

  // Step 2: HOD
  const hodDone = Number(r?.HOD_APPROVAL) === 1;
  const step2: FlowchartStepInfo = {
    step: 2,
    phase: 1,
    actor: 'HOD (Role 7)',
    title: 'Forward / Reject',
    marathiTitle: 'विभागप्रमुख मंजुरी (Forward / Reject)',
    state: rejectedAtHod ? 'rejected' : hodDone ? 'completed' : 'active',
    statusBadge: rejectedAtHod ? 'नाकारले' : hodDone ? 'Forwarded' : 'प्रलंबित',
    detailText: rejectedAtHod
      ? `HOD ने नाकारले${r?.HOD_COMMENT ? ': ' + r.HOD_COMMENT : ''}`
      : hodDone
        ? `विभागप्रमुखांकडून पुढे पाठवले${r?.HOD_APPROVAL_DATE ? ' (' + formatShortDate(r.HOD_APPROVAL_DATE) + ')' : ''}`
        : 'विभागप्रमुख (HOD) यांच्या मान्यतेसाठी प्रलंबित',
  };

  // Step 3: Clerk / Table
  const clerkDone = Number(r?.CHANNEL_APPROVAL_ALLOCATION) === 1;
  const step3: FlowchartStepInfo = {
    step: 3,
    phase: 1,
    actor: 'Table / Clerk (Role 6)',
    title: 'Allocate for Channel Approval',
    marathiTitle: 'टेबल / लिपीक चॅनेल वाटप',
    state: rejectedAtHod
      ? 'pending'
      : rejectedAtClerk
        ? 'rejected'
        : clerkDone
          ? 'completed'
          : hodDone
            ? 'active'
            : 'pending',
    statusBadge: rejectedAtClerk ? 'परत पाठवले' : clerkDone ? 'Allocated' : hodDone ? 'प्रलंबित' : 'प्रतीक्षेत',
    detailText: rejectedAtClerk
      ? `लिपिकाकडून परत${r?.TABLE_COMMENT ? ': ' + r.TABLE_COMMENT : ''}`
      : clerkDone
        ? 'चॅनेल मंजुरीसाठी वर्ग केले'
        : hodDone
          ? 'लिपीक / संशोधन टेबलकडे प्रलंबित'
          : 'HOD मान्यतेनंतर सुरू होईल',
  };

  // Step 4: Superintendent (Select Last Priority & Approve)
  const rawLastP = Number(r?.APPROVED_LAST_PRIORITY || 0);
  const lastPriorityText = rawLastP >= 9 && rawLastP <= 13 ? PRIORITY_NAMES[rawLastP] : 'VC (13 Default)';
  const supApproved = proposalApproved || (!isRejectedAny && deskInfo.stageNumber >= 4) || rejectedAtHigherChannel;
  const step4: FlowchartStepInfo = {
    step: 4,
    phase: 1,
    actor: 'Superintendent (Role 9)',
    title: 'Last Priority निवडा व Approve',
    marathiTitle: 'अधीक्षक: अंतिम प्राधान्य निवडा व Approve',
    state: rejectedAtHod || rejectedAtClerk
      ? 'pending'
      : rejectedAtSup
        ? 'rejected'
        : supApproved
          ? 'completed'
          : clerkDone
            ? 'active'
            : 'pending',
    statusBadge: rejectedAtSup ? 'नाकारले' : supApproved ? 'Approved' : clerkDone ? 'प्रलंबित' : 'प्रतीक्षेत',
    detailText: rejectedAtSup
      ? 'अधीक्षकांनी नाकारले'
      : supApproved
        ? `निवडलेला अंतिम स्तर: ${lastPriorityText}`
        : clerkDone
          ? 'Last Priority निवडून मंजुरी प्रलंबित'
          : 'लिपीक वाटपानंतर सुरू होईल',
  };

  // Step 5: Channel (AR 10 -> DR 11 -> PVC 12 -> VC 13) + Auto-Sync Budgets
  const channelStagesOnly = approvalStages.filter(s => s.step >= 4);
  const channelRouteLabel = channelStagesOnly.length
    ? channelStagesOnly.map(s => `${s.title}`).join(' -> ')
    : 'Superintendent (Final)';
  const budgetsSynced = sanctionRows.length > 0 && Number(r?.FUNDING_AGENCY_STATUS) === 1;
  const step5State: FlowchartStepState = rejectedAtHod || rejectedAtClerk || rejectedAtSup
    ? 'pending'
    : rejectedAtHigherChannel
      ? 'rejected'
      : proposalApproved
        ? 'completed'
        : supApproved
          ? 'active'
          : 'pending';
  const channelTags = channelStagesOnly.map(s => {
    const tone: 'green' | 'blue' | 'red' | 'gray' =
      proposalApproved || deskInfo.stageNumber > s.step
        ? 'green'
        : rejectedAtHigherChannel && deskInfo.stageNumber === s.step
          ? 'red'
          : deskInfo.stageNumber === s.step && supApproved
            ? 'blue'
            : 'gray';
    return { label: s.title, tone };
  });
  const step5: FlowchartStepInfo = {
    step: 5,
    phase: 1,
    actor: 'Channel (10 -> 13)',
    title: `अंतिम मंजुरी (${channelRouteLabel}) व Auto-Sync Budgets`,
    marathiTitle: 'अंतिम चॅनेल मंजुरी व ऑटो-सिंक बजेट',
    state: step5State,
    statusBadge: rejectedAtHigherChannel
      ? 'नाकारले'
      : proposalApproved
        ? (budgetsSynced ? 'मंजूर + Synced' : 'मंजूर')
        : supApproved
          ? deskInfo.deskTitle.split('(')[0].trim()
          : 'प्रतीक्षेत',
    detailText: rejectedAtHigherChannel
      ? deskInfo.statusText
      : proposalApproved
        ? `अंतिम मंजुरी पूर्ण (${channelRouteLabel}) • ${sanctionRows.length} बजेट बाबी Synced (${fmtRs(totalSanctioned)})`
        : supApproved
          ? `${deskInfo.deskTitle} येथे प्रलंबित`
          : 'अधीक्षक मंजुरीनंतर सुरू होईल',
    subTags: channelTags,
  };

  // Step 6: Cashbook (cashbook12): Budget Head (A.2.P.51 / B.2.P.106 / Receipt Head) + Bank Mapping
  const step6State: FlowchartStepState = !proposalApproved
    ? 'pending'
    : cashbookInfo.isCashbookSubmitted
      ? 'completed'
      : 'active';
  const step6: FlowchartStepInfo = {
    step: 6,
    phase: 2,
    actor: 'Cashbook (cashbook12)',
    title: 'Budget Head (A.2.P.51 / B.2.R.106) + Bank Mapping',
    marathiTitle: 'कॅशबुक: बजेट हेड, रिसीप्ट हेड व बँक मॅपिंग',
    state: step6State,
    statusBadge: !proposalApproved ? 'प्रतीक्षेत' : cashbookInfo.isCashbookSubmitted ? 'Mapped' : 'प्रलंबित',
    detailText: !proposalApproved
      ? 'अंतिम सँक्शन मंजुरीनंतर सुरू होईल'
      : cashbookInfo.isCashbookSubmitted
        ? `बँक: ${cashbookInfo.bankName} • Budget: ${cashbookInfo.budgetHeads.join(', ')} • Receipt: ${cashbookInfo.receiptHeads.join(', ')}`
        : `बाकी: ${!cashbookInfo.hasBankAccount ? 'Bank Account, ' : ''}${!cashbookInfo.hasOpeningBudget ? 'Budget Head, ' : ''}${!cashbookInfo.hasReceiptHead ? 'Receipt Head' : ''}`.replace(/, $/, ''),
  };

  // Step 7: Cashier (cash1234): 1st Year Installment (Installment 1)
  const hasInst1 = !!installment1;
  const step7State: FlowchartStepState = hasInst1
    ? 'completed'
    : step6State === 'completed'
      ? 'active'
      : 'pending';
  const step7: FlowchartStepInfo = {
    step: 7,
    phase: 2,
    actor: 'Cashier (cash1234)',
    title: '1st Year हप्ता (Installment 1) नोंद',
    marathiTitle: 'कॅशियर: १ ला वर्ष हप्ता (Installment 1) पावती नोंद',
    state: step7State,
    statusBadge: hasInst1 ? 'जमा (Deposited)' : step6State === 'completed' ? 'प्रलंबित' : 'प्रतीक्षेत',
    detailText: hasInst1
      ? `पावती क्र. ${installment1.RECEIPT_NO || '-'} (${formatShortDate(installment1.RECEIPT_DATE || installment1.DATE)}) • ${fmtRs(year1Received)}`
      : step6State === 'completed'
        ? 'cash1234 लॉगिनवर Installment 1 नोंद प्रलंबित'
        : 'कॅशबुक मॅपिंगनंतर सुरू होईल',
  };

  // Step 8: Year 1 Execution (Travel & Item Permission, Actual Bills PI->HOD->Accounts, Six Monthly / Mid Term)
  const y1PermsTotal = y1TravelPlans.length + y1ItemReqs.length;
  const y1PermsApproved = y1TravelPlans.filter(x => Number(x?.STATUS_CODE) === 1).length + y1ItemReqs.filter(x => Number(x?.STATUS_CODE) === 1).length;
  const isRejectedPerm = (x: any) => Number(x?.STATUS_CODE) === 2 || Number(x?.HOD_APPROVAL) === 2;
  const y1PermsRejected = y1TravelPlans.filter(isRejectedPerm).length + y1ItemReqs.filter(isRejectedPerm).length;
  // NEW: a travel request rejected by the HOD (STATUS 0, HOD_APPROVAL 2) is not pending work (it waits for the PI), same as the year-close check
  const y1PermsPending = y1TravelPlans.filter(x => Number(x?.STATUS_CODE) === 0 && Number(x?.HOD_APPROVAL) !== 2).length + y1ItemReqs.filter(x => Number(x?.STATUS_CODE) === 0).length;
  const y1BillsTotal = y1TravelBills.length + y1ItemBills.length;
  const y1BillsApproved = y1TravelBills.filter(b => Number(b?.IS_APPROVED_FINANCE) === 1).length + y1ItemBills.filter(b => Number(b?.IS_APPROVED_FINANCE) === 1).length;
  const y1BillsPending = y1TravelBills.filter(b => Number(b?.IS_APPROVED_FINANCE) !== 1 && Number(b?.IS_APPROVED_FINANCE) !== 2).length +
    y1ItemBills.filter(b => Number(b?.IS_APPROVED_FINANCE) !== 1 && Number(b?.IS_APPROVED_FINANCE) !== 2).length;
  const y1MidReportsCount = sixMonthReports.length + midTermReports.length;
  const y1PendingAll = y1PermsPending + y1BillsPending;
  const y1WorkDone = hasInst1 && y1PendingAll === 0 && (year1Reports.length > 0 || year1Locked || (y1BillsApproved > 0 && y1MidReportsCount > 0));
  const step8State: FlowchartStepState = !hasInst1
    ? 'pending'
    : y1WorkDone
      ? 'completed'
      : 'active';
  const step8: FlowchartStepInfo = {
    step: 8,
    phase: 2,
    actor: 'PI / HOD / Accounts',
    title: 'Year 1 कामकाज: Travel/Item, बिले (PI->HOD->Accounts), 6-Monthly / Mid-Term',
    marathiTitle: '१ ले वर्ष कामकाज (परवानगी, प्रत्यक्ष बिले व मध्यवर्ती अहवाल)',
    state: step8State,
    statusBadge: !hasInst1
      ? 'प्रतीक्षेत'
      : y1WorkDone
        ? 'पूर्ण (Settled)'
        : y1PendingAll > 0
          ? `${y1PendingAll} प्रलंबित`
          : 'सुरू (Ongoing)',
    detailText: !hasInst1
      ? '1st Year हप्ता जमा झाल्यावर सुरू होईल'
      : `परवानगी: ${y1PermsApproved}/${y1PermsTotal}${y1PermsRejected ? ` (नाकारलेल्या: ${y1PermsRejected})` : ''} • बिले (Accounts): ${y1BillsApproved}/${y1BillsTotal} (${fmtRs(year1Spent)}) • 6M: ${sixMonthReports.length}, Mid-Term: ${midTermReports.length}`,
  };

  // Step 9: Year 1 Yearly Progress Report + 1st Year UC & Statement of Expenditure
  const y1ReportDone = year1Reports.length > 0;
  const hasFirstUc = !!ucSummary.firstUcPdf || ucSummary.hasUcContent;
  const hasFirstExp = !!ucSummary.firstExpPdf || ucSummary.hasExpContent;
  const step9State: FlowchartStepState = !hasInst1
    ? 'pending'
    : y1ReportDone
      ? 'completed'
      : 'active';
  const step9: FlowchartStepInfo = {
    step: 9,
    phase: 2,
    actor: 'PI (Role 4)',
    title: 'Year 1 Yearly Progress Report + 1st Year UC & Statement of Expenditure',
    marathiTitle: '१ ला वार्षिक प्रगती अहवाल + 1st Year UC व Statement of Expenditure',
    state: step9State,
    statusBadge: !hasInst1 ? 'प्रतीक्षेत' : y1ReportDone ? 'सादर (Submitted)' : 'प्रलंबित',
    detailText: !hasInst1
      ? '1st Year निधी प्राप्तीनंतर सादर करावे'
      : `वार्षिक अहवाल: ${year1Reports.length} • UC PDF: ${ucSummary.firstUcPdf ? 'तयार' : (hasFirstUc ? 'Saved' : 'बाकी')} • Exp. Statement: ${ucSummary.firstExpPdf ? 'तयार' : (hasFirstExp ? 'Saved' : 'बाकी')}`,
    actionRoute: `/yearlyProgressReport/yearlyProgressReport/${r?.TRAN_NO}`,
  };

  // Step 10: Year 1 Lock & Unspent Carry-Forward (Year 2 Available = Year 2 Sanctioned + Year 1 Unspent)
  const step10Done = expectedYears >= 2
    ? (Number(r?.PROJECT_YEAR || 1) >= 2 || payments.length >= 2 || (y1ReportDone && year1Locked))
    : (y1ReportDone && y1PendingAll === 0) || alreadyCompleted;
  const step10State: FlowchartStepState = !hasInst1
    ? 'pending'
    : step10Done
      ? 'completed'
      : y1ReportDone
        ? 'active'
        : 'pending';
  const step10: FlowchartStepInfo = {
    step: 10,
    phase: 2,
    actor: 'System / Carry-Forward',
    title: expectedYears >= 2
      ? 'Year 1 Lock व शिल्लक निधी Carry-Forward (Year 2 Available = Year 2 Sanctioned + Year 1 Unspent)'
      : 'Year 1 Closing & Unspent Summary',
    marathiTitle: 'वर्ष १ लॉक व शिल्लक निधी Carry-Forward',
    state: step10State,
    statusBadge: !hasInst1 ? 'प्रतीक्षेत' : step10Done ? (year1Locked ? 'Locked + CF' : 'पूर्ण') : y1ReportDone ? 'अंतिम टप्प्यात' : 'प्रतीक्षेत',
    detailText: expectedYears >= 2
      ? `Y1 प्राप्ती/सँक्शन ${fmtRs(year1BaseFund)} - खर्च ${fmtRs(year1Spent)} = Unspent ${fmtRs(year1Unspent)} | Y2 Available: ${fmtRs(year2Sanction)} + ${fmtRs(year1Unspent)} = ${fmtRs(year2Available)}`
      : `१ वर्षीय प्रकल्प • खर्च ${fmtRs(year1Spent)} / शिल्लक ${fmtRs(year1Unspent)}`,
  };

  // Steps 11, 12, 13 (Year 2 - skipped cleanly if 1-year project)
  const hasInst2 = expectedYears >= 2 && (payments.length >= 2 || (year2Sanction > 0 && payments.length >= 1 && totalReceived + 0.01 >= totalSanctioned));
  const step11: FlowchartStepInfo = expectedYears < 2
    ? {
        step: 11,
        phase: 3,
        actor: 'Cashier (cash1234)',
        title: 'Finance Process वर 2nd Year हप्ता (Installment 2) नोंद',
        marathiTitle: '२ रा वर्ष हप्ता नोंद',
        state: 'skipped',
        statusBadge: 'लागू नाही (1 Yr)',
        detailText: 'हा १ वर्षाचा प्रकल्प असल्यामुळे २ऱ्या वर्षाचा हप्ता लागू नाही.',
      }
    : {
        step: 11,
        phase: 3,
        actor: 'Cashier (cash1234)',
        title: 'Finance Process वर 2nd Year हप्ता (Installment 2) नोंद',
        marathiTitle: 'कॅशियर: २ रा वर्ष हप्ता (Installment 2) नोंद',
        state: hasInst2 ? 'completed' : step10Done ? 'active' : 'pending',
        statusBadge: hasInst2 ? 'जमा (Deposited)' : step10Done ? 'प्रलंबित' : 'प्रतीक्षेत',
        detailText: installment2
          ? `पावती क्र. ${installment2.RECEIPT_NO || '-'} (${formatShortDate(installment2.RECEIPT_DATE || installment2.DATE)}) • ${fmtRs(parseNum(installment2.DEPOSIT_AMOUNT))}`
          : hasInst2
            ? `एकूण अनुदान प्राप्त: ${fmtRs(totalReceived)} / ${fmtRs(totalSanctioned)}`
            : step10Done
              ? 'cash1234 लॉगिनवर Finance Process द्वारे 2nd Year हप्ता नोंद प्रलंबित'
              : 'Year 1 Lock व वार्षिक अहवालानंतर सुरू होईल',
      };

  const y2PermsTotal = y2TravelPlans.length + y2ItemReqs.length;
  const y2PermsApproved = y2TravelPlans.filter(x => Number(x?.STATUS_CODE) === 1).length + y2ItemReqs.filter(x => Number(x?.STATUS_CODE) === 1).length;
  const y2PermsRejected = y2TravelPlans.filter(isRejectedPerm).length + y2ItemReqs.filter(isRejectedPerm).length;
  const y2BillsTotal = y2TravelBills.length + y2ItemBills.length;
  const y2BillsApproved = y2TravelBills.filter(b => Number(b?.IS_APPROVED_FINANCE) === 1).length + y2ItemBills.filter(b => Number(b?.IS_APPROVED_FINANCE) === 1).length;
  const step12Done = expectedYears >= 2 && hasInst2 && permissionsAndBillsSettled && (year2Reports.length > 0 || y2BillsApproved > 0 || alreadyCompleted);
  const step12: FlowchartStepInfo = expectedYears < 2
    ? {
        step: 12,
        phase: 3,
        actor: 'PI / HOD / Accounts',
        title: 'Year 2 कामकाज: Travel व Item Purchase (PROJECT_YEAR = 2), सर्व बिले Settled',
        marathiTitle: '२ रे वर्ष कामकाज व बिले निकाली',
        state: 'skipped',
        statusBadge: 'लागू नाही (1 Yr)',
        detailText: 'हा १ वर्षाचा प्रकल्प आहे.',
      }
    : {
        step: 12,
        phase: 3,
        actor: 'PI / HOD / Accounts',
        title: 'Year 2 कामकाज: Travel व Item Purchase (PROJECT_YEAR = 2), सर्व बिले Accounts ने Settled करणे',
        marathiTitle: '२ रे वर्ष कामकाज व सर्व बिले Accounts ने Settled करणे',
        state: step12Done ? 'completed' : (hasInst2 || year2Started) ? 'active' : 'pending',
        statusBadge: step12Done ? 'Settled' : !hasInst2 && !year2Started ? 'प्रतीक्षेत' : pendingWorkAll > 0 ? `${pendingWorkAll} प्रलंबित` : 'सुरू',
        detailText: (!hasInst2 && !year2Started)
          ? '2nd Year हप्ता नोंद झाल्यावर सुरू होईल'
          : `Y2 परवानगी: ${y2PermsApproved}/${y2PermsTotal}${y2PermsRejected ? ` (नाकारलेल्या: ${y2PermsRejected})` : ''} • Y2 बिले: ${y2BillsApproved}/${y2BillsTotal} (${fmtRs(year2Spent)}) • प्रलंबित कामे: ${pendingWorkAll}`,
      };

  const y2ReportDone = expectedYears >= 2 && (year2Reports.length > 0 || yearlyReports.length >= expectedYears);
  const step13: FlowchartStepInfo = expectedYears < 2
    ? {
        step: 13,
        phase: 3,
        actor: 'PI (Role 4)',
        title: 'Year 2 Yearly Progress Report + 2nd Year UC & Statement of Expenditure',
        marathiTitle: '२ रा वार्षिक अहवाल + UC व Statement of Expenditure',
        state: 'skipped',
        statusBadge: 'लागू नाही (1 Yr)',
        detailText: 'हा १ वर्षाचा प्रकल्प आहे.',
      }
    : {
        step: 13,
        phase: 3,
        actor: 'PI (Role 4)',
        title: 'Year 2 Yearly Progress Report + 2nd Year UC & Statement of Expenditure',
        marathiTitle: '२ रा वार्षिक प्रगती अहवाल + 2nd Year UC व Statement of Expenditure',
        state: y2ReportDone ? 'completed' : hasInst2 ? 'active' : 'pending',
        statusBadge: y2ReportDone ? 'सादर (Submitted)' : hasInst2 ? 'प्रलंबित' : 'प्रतीक्षेत',
        detailText: !hasInst2
          ? '2nd Year निधी प्राप्तीनंतर सादर करावे'
          : `२रा वार्षिक अहवाल: ${year2Reports.length || (yearlyReports.length >= expectedYears ? 1 : 0)} • 2nd UC PDF: ${ucSummary.secondUcPdf ? 'तयार' : 'बाकी'} • 2nd Exp. Statement: ${ucSummary.secondExpPdf ? 'तयार' : 'बाकी'}`,
        actionRoute: `/yearlyProgressReport/yearlyProgressReport/${r?.TRAN_NO}`,
      };

  // Step 14: Final Completion Readiness Check (6 अटी पूर्ण आहेत का?)
  const passedChecks = checklist.filter(c => c.done).length;
  const step14Done = isEligibleForFinalReport || alreadyCompleted;
  const step14: FlowchartStepInfo = {
    step: 14,
    phase: 3,
    actor: 'System Check',
    title: 'Final Completion Readiness Check (6 अटी पूर्ण आहेत का?)',
    marathiTitle: 'अंतिम समाप्ती पात्रता तपासणी (६ अटी)',
    state: !proposalApproved ? 'pending' : step14Done ? 'completed' : (y2ReportDone || y1ReportDone) ? 'active' : 'pending',
    statusBadge: step14Done ? `होय (${passedChecks}/6)` : `${passedChecks}/6 अटी`,
    detailText: step14Done
      ? `सर्व ${passedChecks}/6 अटी पूर्ण — अंतिम समाप्ती अहवालासाठी पात्र`
      : `${passedChecks}/6 अटी पूर्ण • काही अटी प्रलंबित`,
  };

  // Step 15: Final Project Completion Report Submit & PDF Download (PROJECT_COMPLETION_STATUS = 1)
  const latestFinal = [...finalReports].sort((a, b) => Number(b?.CODE || 0) - Number(a?.CODE || 0))[0] || null;
  const step15: FlowchartStepInfo = {
    step: 15,
    phase: 4,
    actor: 'PI / Admin',
    title: 'Final Project Completion Report सबमिट व PDF डाउनलोड (PROJECT_COMPLETION_STATUS = 1)',
    marathiTitle: 'अंतिम प्रकल्प समाप्ती अहवाल सबमिट व PDF डाउनलोड',
    state: alreadyCompleted ? 'completed' : step14Done ? 'active' : 'pending',
    statusBadge: alreadyCompleted ? 'पूर्ण (Status = 1)' : step14Done ? 'तयार (Ready)' : 'प्रतीक्षेत',
    detailText: alreadyCompleted
      ? `पूर्ण दिनांक: ${formatShortDate(latestFinal?.COMPLETION_DATE || latestFinal?.DATE)} • कागदपत्रे: ${finalAttachments.length} • PROJECT_COMPLETION_STATUS = 1`
      : step14Done
        ? '६ अटी पूर्ण — आता Final Completion Report सबमिट व PDF डाउनलोड करू शकता'
        : '६ अटी पूर्ण झाल्यावर अनलॉक होईल',
    actionRoute: `/finalProjectReport/finalProjectCompletionReport/${r?.TRAN_NO}`,
  };

  // Step 16: PI All History & MIS Reports / Dashboard Updated
  const step16: FlowchartStepInfo = {
    step: 16,
    phase: 4,
    actor: 'History & MIS',
    title: 'PI All History व MIS Reports / Dashboard अद्ययावत',
    marathiTitle: 'PI All History, MIS Reports व Dashboard अद्ययावत',
    state: alreadyCompleted ? 'completed' : proposalApproved ? 'active' : 'pending',
    statusBadge: alreadyCompleted ? 'पूर्ण अद्ययावत' : proposalApproved ? 'Live Synced' : 'प्रतीक्षेत',
    detailText: alreadyCompleted
      ? 'प्रकल्प पूर्ण स्थिती PI All History, MIS Reports आणि Dashboard वर अद्ययावत झाली आहे'
      : proposalApproved
        ? 'प्रकल्प प्रगती PI History, MIS Reports आणि Dashboard वर लाईव्ह अद्ययावत होत आहे'
        : 'मंजुरीनंतर MIS अहवालांमध्ये अद्ययावत होईल',
    actionRoute: '/MyProjectProposal/piAllHistory',
  };

  // Per-request status for Travel / Item Purchase (permission stage + actual bill stage)
  type Tone = RequestStatusRow['permissionTone'];
  const permissionStage = (x: any): { text: string; tone: Tone } => {
    if (Number(x?.STATUS_CODE) === 1) return { text: 'अंतिम मंजूर', tone: 'green' };
    if (Number(x?.HOD_APPROVAL) === 2) return { text: 'HOD ने नाकारले', tone: 'red' };
    if (Number(x?.STATUS_CODE) === 2) return { text: 'चॅनेल मध्ये नाकारले (Superintendent/वरिष्ठ)', tone: 'red' };
    if (Number(x?.HOD_APPROVAL) !== 1) return { text: 'HOD कडे प्रलंबित', tone: 'amber' };
    if (Number(x?.CHANNEL_APPROVAL_ALLOCATION) !== 1) return { text: 'लिपिक (Table) कडे प्रलंबित', tone: 'amber' };
    return { text: 'चॅनेल मंजुरी प्रलंबित', tone: 'blue' };
  };
  const billStage = (rows: any[], isItem: boolean): { text: string; tone: Tone } => {
    if (!rows.length) return { text: 'बिल नोंद नाही', tone: 'gray' };
    const live = rows.filter(b => !(isItem && Number(b?.STATUS_CODE) === 9));
    if (!live.length) return { text: 'PI ने प्रत्यक्ष खर्चाची बिले अपलोड करणे बाकी', tone: 'amber' };
    if (live.some(b => Number(b?.IS_APPROVED_FINANCE) === 2)) return { text: 'Finance ने नाकारले', tone: 'red' };
    if (live.some(b => Number(b?.HOD_APPROVAL) === 2)) return { text: 'HOD ने नाकारले', tone: 'red' };
    if (live.every(b => Number(b?.IS_APPROVED_FINANCE) === 1)) return { text: 'Finance ने मंजूर', tone: 'green' };
    if (live.some(b => Number(b?.HOD_APPROVAL) !== 1)) return { text: 'HOD कडे प्रलंबित', tone: 'amber' };
    return { text: 'Finance (pgbills) कडे प्रलंबित', tone: 'blue' };
  };
  // Step-wise flow of one permission request (same chain as the proposal, with rejection shown at the desk)
  const permissionStages = (x: any, chRows: any[]): RequestStage[] => {
    const out: RequestStage[] = [{ label: 'PI सादर', state: 'completed' }];
    const hodRej = Number(x?.HOD_APPROVAL) === 2;
    const hodOk = Number(x?.HOD_APPROVAL) === 1;
    out.push({
      label: 'HOD',
      state: hodRej ? 'rejected' : hodOk ? 'completed' : 'active',
      note: hodRej ? (x?.HOD_COMMENT || 'नाकारले') : undefined,
    });
    if (hodRej) {
      out.push({ label: 'Table / Clerk', state: 'pending' }, { label: 'Superintendent (9)', state: 'pending' }, { label: 'अंतिम मंजुरी', state: 'pending' });
      return out;
    }
    const alloc = Number(x?.CHANNEL_APPROVAL_ALLOCATION);
    // Superintendent (9) rejecting sets CHANNEL_APPROVAL_ALLOCATION=2 and STATUS_CODE=2 together with a channel row (Priority 9, STATUS 2);
    // that is a channel rejection, not a Clerk rejection.
    const supRej = alloc === 2 && Number(x?.STATUS_CODE) === 2 && chRows.some(c => Number(c?.STATUS_CODE) === 2);
    const clerkRej = alloc === 2 && !supRej;
    out.push({
      label: 'Table / Clerk',
      state: clerkRej ? 'rejected' : (alloc === 1 || supRej) ? 'completed' : hodOk ? 'active' : 'pending',
      note: clerkRej ? (x?.TABLE_COMMENT || 'परत पाठवले') : undefined,
    });
    const finalOk = Number(x?.STATUS_CODE) === 1;
    const latest = new Map<number, any>();
    [...chRows].sort((a, b) => Number(a?.CODE || 0) - Number(b?.CODE || 0)).forEach(c => latest.set(Number(c.Priority), c));
    const prios = [...latest.keys()].sort((a, b) => a - b);
    if (!prios.includes(9)) prios.unshift(9);
    let lastDone = 0;
    let stopped = false;
    prios.forEach(pr => {
      const row = latest.get(pr);
      const name = PRIORITY_NAMES[pr] || `Priority ${pr}`;
      if (!alloc || (alloc !== 1 && !supRej)) { out.push({ label: name, state: 'pending' }); return; }
      if (row && Number(row.STATUS_CODE) === 2) {
        out.push({ label: name, state: 'rejected', note: row.CHANN_COMMENT || 'नाकारले' });
        stopped = true;
      } else if (row && Number(row.STATUS_CODE) === 1) {
        out.push({ label: name, state: 'completed', note: row.CHANN_COMMENT || undefined });
        lastDone = pr;
      } else {
        out.push({ label: name, state: stopped ? 'pending' : 'active' });
      }
    });
    if (alloc === 1 && !finalOk && !stopped && lastDone >= 9 && lastDone < 13) {
      out.push({ label: PRIORITY_NAMES[lastDone + 1] || `Priority ${lastDone + 1}`, state: 'active' });
    }
    out.push({ label: 'अंतिम मंजुरी', state: finalOk ? 'completed' : 'pending' });
    return out;
  };
  const billStages = (rows: any[], isItem: boolean): RequestStage[] => {
    const live = rows.filter(b => !(isItem && Number(b?.STATUS_CODE) === 9));
    const piDone = live.length > 0;
    const hodRejRow = live.find(b => Number(b?.HOD_APPROVAL) === 2);
    const hodOk = piDone && live.every(b => Number(b?.HOD_APPROVAL) === 1);
    const finRejRow = live.find(b => Number(b?.IS_APPROVED_FINANCE) === 2);
    const finOk = piDone && live.every(b => Number(b?.IS_APPROVED_FINANCE) === 1);
    return [
      { label: 'PI: प्रत्यक्ष खर्चाची बिले अपलोड', state: piDone ? 'completed' : 'active' },
      { label: 'HOD (बिले)', state: hodRejRow ? 'rejected' : hodOk ? 'completed' : piDone ? 'active' : 'pending', note: hodRejRow ? (hodRejRow.HOD_COMMENT || 'नाकारले') : undefined },
      { label: 'Finance (pgbills)', state: finRejRow ? 'rejected' : finOk ? 'completed' : hodOk ? 'active' : 'pending', note: finRejRow ? (finRejRow.FINANCE_USER_COMMENT || 'नाकारले') : undefined },
    ];
  };
  const itemChannelRows: any[] = Array.isArray(r?.itemChannelTran) ? r.itemChannelTran : [];
  const travelChannelRows: any[] = Array.isArray(r?.travelChannelTran) ? r.travelChannelTran : [];

  const requests: RequestStatusRow[] = [
    ...itemRequests.map((x): RequestStatusRow => {
      const ps = permissionStage(x);
      const itemBillRows = itemBills.filter(b => Number(b?.ITEM_PURCHASE_PERMISSION_ID) === Number(x?.CODE));
      const stages = [
        ...permissionStages(x, itemChannelRows.filter(c => Number(c?.ITEM_PURCHASE_PERMISSION_ID) === Number(x?.CODE))),
        ...(Number(x?.STATUS_CODE) === 1 ? billStages(itemBillRows, true) : []),
      ];
      const bs = Number(x?.STATUS_CODE) === 1 ? billStage(itemBills.filter(b => Number(b?.ITEM_PURCHASE_PERMISSION_ID) === Number(x?.CODE)), true) : { text: '-', tone: 'gray' as Tone };
      return {
        stages,
        kind: 'ITEM', code: Number(x?.CODE), year: detectRowYear(x),
        title: [x?.ITEM_HEAD_NAME, x?.ITEM_SUB_HEAD_NAME].filter(Boolean).join(' / ') || 'Item Purchase',
        amount: parseNum(x?.ITEM_COST),
        permissionText: ps.text, permissionTone: ps.tone, billText: bs.text, billTone: bs.tone,
      };
    }),
    ...travelPlans.map((x): RequestStatusRow => {
      const ps = permissionStage(x);
      const rows = travelBills.filter(b => Number(b?.TRAVEL_PERMISSION_ID) === Number(x?.CODE));
      const bs = Number(x?.STATUS_CODE) === 1 ? billStage(rows, false) : { text: '-', tone: 'gray' as Tone };
      const stages = [
        ...permissionStages(x, travelChannelRows.filter(c => Number(c?.TRAVEL_PERMISSION_ID) === Number(x?.CODE))),
        ...(Number(x?.STATUS_CODE) === 1 ? billStages(rows, false) : []),
      ];
      return {
        stages,
        kind: 'TRAVEL', code: Number(x?.CODE), year: detectRowYear(x),
        title: x?.TRAVEL_PLAN_NAME || 'Travel',
        amount: rows.reduce((s, b) => s + parseNum(b?.ACTUAL_EXPENDITURE), 0),
        permissionText: ps.text, permissionTone: ps.tone, billText: bs.text, billTone: bs.tone,
      };
    }),
  ];

  const steps: FlowchartStepInfo[] = [
    step1, step2, step3, step4,
    step5, step6, step7, step8,
    step9, step10, step11, step12,
    step13, step14, step15, step16,
  ];

  // Freeze downstream steps if proposal was rejected in Phase 1
  if (isRejectedAny) {
    const rejIdx = steps.findIndex(s => s.state === 'rejected');
    if (rejIdx >= 0) {
      for (let i = rejIdx + 1; i < steps.length; i++) {
        if (steps[i].state !== 'skipped') {
          steps[i].state = 'pending';
        }
      }
    }
  }

  const applicableSteps = steps.filter(s => s.state !== 'skipped');
  const completedCount = applicableSteps.filter(s => s.state === 'completed').length;
  const overallPercentage = applicableSteps.length ? Math.round((completedCount / applicableSteps.length) * 100) : 0;

  const currentActive = steps.find(s => s.state === 'rejected') || steps.find(s => s.state === 'active') || steps[steps.length - 1];
  const lifecyclePhaseKey: FlowchartProgressSummary['lifecyclePhaseKey'] = isRejectedAny
    ? 'REJECTED'
    : alreadyCompleted
      ? 'COMPLETED'
      : step14Done
        ? 'READY'
        : expectedYears >= 2 && (hasInst2 || year2Started)
          ? 'YEAR2'
          : hasInst1
            ? 'YEAR1'
            : proposalApproved
              ? 'CASHBOOK'
              : 'APPROVAL';

  const phases = [
    {
      phase: 1 as const,
      title: 'टप्पा १: प्रस्ताव व चॅनेल मंजुरी (Steps 1–5)',
      subtitle: 'PI प्रस्ताव सादरीकरण, HOD, Clerk, Superintendent प्राधान्य निवड व चॅनेल अंतिम मंजुरी + Auto-Sync बजेट',
      steps: steps.slice(0, 5),
    },
    {
      phase: 2 as const,
      title: 'टप्पा २: कॅशबुक व १ ले वर्ष कामकाज (Steps 6–10)',
      subtitle: 'बँक/बजेट हेड मॅपिंग, Installment 1, Year 1 परवानग्या/बिले/अहवाल, UC व Year 1 Lock + Carry-Forward',
      steps: steps.slice(5, 10),
    },
    {
      phase: 3 as const,
      title: 'टप्पा ३: २ रे वर्ष व ६ अटी तपासणी (Steps 11–14)',
      subtitle: 'Installment 2, Year 2 कामकाज व Settled बिले, 2nd Year UC/Statement व Final Completion Readiness Check',
      steps: steps.slice(10, 14),
    },
    {
      phase: 4 as const,
      title: 'टप्पा ४: अंतिम प्रकल्प समाप्ती व MIS (Steps 15–16)',
      subtitle: 'Final Completion Report सबमिट व PDF डाउनलोड (Status = 1) व PI History / MIS / Dashboard अद्ययावत',
      steps: steps.slice(14, 16),
    },
  ];

  return {
    requests,
    steps,
    phases,
    completedCount,
    applicableCount: applicableSteps.length,
    overallPercentage,
    lifecyclePhaseKey,
    currentStepTitle: `Step ${currentActive.step}: ${currentActive.marathiTitle}`,
    deskInfo,
    cashbookInfo,
    financial: {
      expectedYears,
      durationMonths,
      totalSanctioned,
      totalReceived,
      totalExpenditure,
      unspentBalance,
      year1Sanction,
      year1Received,
      year1Spent,
      year1Unspent,
      year1Locked,
      year2Sanction,
      year2Received,
      year2Spent,
      year2Available,
    },
    checklist,
    payments,
    ucSummary,
    finalReports,
    finalAttachments,
    yearlyAttachments,
  };
}
