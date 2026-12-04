import Swal from 'sweetalert2';

/**
 * Plain-language "what happened / where did it go" messages shown after Approve / Reject / Forward.
 * Only the message text lives here; the approval logic itself is not touched.
 * Menu names are the exact names shown in the left menu (shared/menu-items/menu-items.ts).
 */

export const MENU = {
  itemPending: "'Pending Item Permission'",
  itemChannel: "'Pending Item Permission Approval Channel'",
  itemRejected: "'Rejected Item Purchase Permission'",
  itemRequestNew: "'Request For Item Purchase Permission'",
  itemBills: "'Approve Item Purchase Requests'",
  travelClerk: "'Travel Permission Requests'",
  travelRequestNew: "'Request Travel Permission'",
  travelPending:"'Pending Travel Permission'",
  travelChannel: "'Pending Travel Permissions Approval Channel'",
  travelRejected: "'Rejected Travel Permission'",
  travelApproved: "'Approved Travel Permission'",
  travelBills: "'Travel Expense Approval Accounts'",
  // main proposal
  proposalPending: "'Pending Approval'",
  proposalChannel: "'Proposal Pending For Approval'",
  proposalRejectHod: "'Reject Proposal From HOD'",
  proposalRejectTable: "'Reject Proposal From Table'",
  proposalRejectChannel: "'Reject Proposal From Channel'",
  proposalApproved: "'Approved Proposal'",
  proposalProgress: "'Detailed Progress & Cash (सविस्तर प्रगती)'",
  cashbookList: "'Funding Sanctioned Projects'",
  financeProcess: "'Finance Process'",
};

const DESK: Record<number, string> = {
  9: 'Superintendent (9)',
  10: 'Assistant Registrar (10)',
  11: 'Deputy Registrar (11)',
  12: 'Pro Vice-Chancellor (12)',
  13: 'Vice-Chancellor (13)',
};

export const deskName = (p: number): string => DESK[p] || ('Priority ' + p);

/** Shows the result as: what you did (bold) + where it went and which menu to open. */
export function flowSuccess(done: string, next: string): void {
  Swal.fire({
    icon: 'success',
    title: 'Success!',
    html: `<div><b>${done}</b></div><div style="margin-top:10px; text-align:left;">${next}</div>`,
  });
}

/** Priority of the logged-in user (same value the approval screens send as Priority). */
export function loggedPriority(): number {
  try {
    const u = JSON.parse(localStorage.getItem('user') || '{}');
    return Number(u?.employee?.[0]?.empRole?.mstDocFlowMasterRole?.[0]?.Priority || 0);
  } catch {
    return 0;
  }
}

const lastOf = (ngRoleMaster: any): number => {
  const v = (ngRoleMaster !== null && typeof ngRoleMaster === 'object') ? ngRoleMaster.value : ngRoleMaster;
  return Number(v || 0);
};

/**
 * Text after a channel approval.
 * kind 'item' / 'travel' decides the menu names; ngRoleMaster is the "last approval priority" dropdown that
 * the Superintendent (9) fills.
 */
export function channelApprovedText(kind: 'item' | 'travel' | 'proposal', ngRoleMaster?: any): string {
  const p = loggedPriority();
  const last = lastOf(ngRoleMaster);
  const chMenu = kind === 'item' ? MENU.itemChannel : kind === 'travel' ? MENU.travelChannel : MENU.proposalChannel;
  const finalText = kind === 'item'
    ? `हा अंतिम स्तर होता, त्यामुळे <b>अंतिम मंजुरी झाली</b>. PI ने आता प्रत्यक्ष खर्चाची बिले ${MENU.itemBills} मेन्यूमध्ये अपलोड करायची आहेत.`
    : kind === 'travel'
      ? `हा अंतिम स्तर होता, त्यामुळे <b>अंतिम मंजुरी झाली</b>. PI ला ते ${MENU.travelApproved} मध्ये दिसेल आणि तिथून प्रत्यक्ष खर्चाची बिले अपलोड करता येतील.`
      : `हा अंतिम स्तर होता, त्यामुळे <b>प्रस्तावाला अंतिम मंजुरी झाली</b>. PI ला तो ${MENU.proposalApproved} मध्ये दिसेल. आता <b>cashbook12</b> ने ${MENU.cashbookList} मेन्यूमध्ये बजेट हेड आणि बँक निवडायची आहे.`;
  const nextText = (n: number) => `आता हे <b>${deskName(n)}</b> कडे गेले आहे. त्यांना ते ${chMenu} मेन्यूमध्ये दिसेल.`;

  if (p === 13) return finalText;
  if (p === 9 && last) return last === 9 ? finalText : nextText(10);
  if (p >= 9 && p < 13) {
    return `जर हा अंतिम स्तर नसेल तर हे <b>${deskName(p + 1)}</b> कडे गेले आहे (त्यांना ${chMenu} मध्ये दिसेल). अंतिम स्तर असेल तर अंतिम मंजुरी झाली आहे.`;
  }
  return `हे पुढील अधिकाऱ्याकडे गेले आहे. ते ${chMenu} मेन्यूमध्ये दिसेल.`;
}

/** Text after a channel rejection (it goes back to the previous level for re-approval). */
export function channelRejectedText(kind: 'item' | 'travel' | 'proposal'): string {
  const p = loggedPriority();
  const chMenu = kind === 'item' ? MENU.itemChannel : kind === 'travel' ? MENU.travelChannel : MENU.proposalChannel;
  if (kind === 'proposal' && p === 9) {
    return `हे <b>Table / Clerk</b> कडे परत गेले आहे. त्यांना ते ${MENU.proposalPending} मेन्यूमध्ये दिसेल (तिथे ते दुरुस्त करून पुन्हा पाठवतील). PI ला फक्त माहितीसाठी ${MENU.proposalRejectChannel} मध्ये दिसेल. तुम्ही दिलेले कारण (comment) त्यांना दिसेल.`;
  }
  if (kind === 'proposal') {
    return `हे मागील अधिकाऱ्याकडे फेरमंजुरीसाठी परत गेले आहे. त्यांना ते ${chMenu} मेन्यूमध्ये दिसेल. PI ला ते ${MENU.proposalRejectChannel} मेन्यूमध्ये दिसेल. तुम्ही दिलेले कारण (comment) त्यांना दिसेल.`;
  }
  if (p === 9) {
    const clerkMenu = kind === 'travel' ? MENU.travelClerk : MENU.itemPending;
    return `हे <b>Table / Clerk</b> कडे परत गेले आहे. त्यांना ते ${clerkMenu} मेन्यूमध्ये दिसेल (तिथे ते दुरुस्त करून पुन्हा पाठवतील). तुम्ही दिलेले कारण (comment) त्यांना दिसेल.`;
  }
  const prev = p > 9 ? `<b>${deskName(p - 1)}</b>` : 'मागील अधिकारी';
  return `हे ${prev} कडे फेरमंजुरीसाठी परत गेले आहे. त्यांना ते ${chMenu} मेन्यूमध्ये दिसेल. तुम्ही दिलेले कारण (comment) त्यांना दिसेल.`;
}
