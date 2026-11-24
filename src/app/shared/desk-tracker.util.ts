/**
 * Utility to calculate real-time proposal desk tracking and contact information
 * Flow: HOD -> Clerk -> Superintendent -> AR -> DR -> PVC -> VC -> Accounts
 */

export interface DeskInfo {
  deskTitle: string;        // e.g. "अधीक्षक (Superintendent)"
  deskRole: string;         // e.g. "C&U.D.S. / संशोधन विभाग"
  contactPerson: string;    // e.g. "अधीक्षक, संशोधन विभाग"
  contactPhone: string;     // e.g. "०२३१-२६०९०००"
  stageNumber: number;      // 1 to 7
  statusTone: 'saffron' | 'green' | 'red' | 'blue';
  statusText: string;
  progressPercentage: number; // 0 to 100%
}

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

  // 1. Rejected checks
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
  if (r.CHANNEL_APPROVAL_ALLOCATION === 2) {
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
  if (r.STATUS_CODE === 2) {
    return {
      deskTitle: 'चॅनेल कमिटी',
      deskRole: 'विद्यापीठ प्रशासन',
      contactPerson: 'C&U.D.S. विभाग',
      contactPhone: '०२३१-२६०९०००',
      stageNumber: 0,
      statusTone: 'red',
      statusText: 'प्रस्ताव नामंजूर (Rejected)',
      progressPercentage: 0
    };
  }

  // 2. Final Approval
  if (r.STATUS_CODE === 1) {
    return {
      deskTitle: 'फायनान्स व कॅशबुक विभाग',
      deskRole: 'निधी वितरण व बँक खाते वाटप',
      contactPerson: 'कॅशबुक / लेखा विभाग (CashBook Section)',
      contactPhone: '०२३१-२६०९१४५',
      stageNumber: 7,
      statusTone: 'green',
      statusText: 'अंतिम मंजूर (Approved - Sent to Finance)',
      progressPercentage: 100
    };
  }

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
      progressPercentage: 15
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
      progressPercentage: 30
    };
  }

  // 5. In Channel (Priority 9 to 13)
  const channelList = Array.isArray(r.channel) ? r.channel : [];
  const approvedPriorities = channelList
    .filter((ch: any) => ch.STATUS_CODE === 1)
    .map((ch: any) => Number(ch.Priority));
  const maxPriority = approvedPriorities.length > 0 ? Math.max(...approvedPriorities) : 0;

  if (maxPriority < 9) {
    return {
      deskTitle: 'अधीक्षक (Superintendent)',
      deskRole: 'महाविद्यालय व विद्यापीठ विकास विभाग (C&U.D.S.)',
      contactPerson: 'अधीक्षक, संशोधन विभाग',
      contactPhone: '०२३१-२६०९०००',
      stageNumber: 3,
      statusTone: 'saffron',
      statusText: 'अधीक्षक मान्यतेसाठी प्रलंबित',
      progressPercentage: 45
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
      progressPercentage: 60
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
      progressPercentage: 75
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
      progressPercentage: 90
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
      progressPercentage: 95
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
