export const closeExamples: Record<string, {
  title: string;
  example: string;
  handoff: string;
  question: string;
  answer: string;
  cta: string;
}> = {
  'client-invoice-preparation': {
    title: 'Keep a milestone invoice on hold until the client accepts the work',
    example: 'A bill is due on the schedule, but the delivery note shows only one of two required items. Prepare the draft, attach that note and the cited contract milestone, then flag the missing acceptance. Once the delivery owner provides it, the billing reviewer can approve the charge and record release.',
    handoff: 'The reviewer receives the draft, rate and source references, and any open approval. Once issued, the invoice number, delivery record, and follow-up date move into receivables.',
    question: 'Can recurring invoices be sent on a schedule?',
    answer: 'Yes, within an approved cadence and release rule. Hold any invoice with changed terms, a new billing contact, or a missing source event for review.',
    cta: 'Scope your client invoicing workflow',
  },
  'outsourced-loan-and-debt-schedule-bookkeeping-services': {
    title: 'Explain a lender fee before the balance is signed off',
    example: 'A bank debit agrees to the lender’s payment total, but the lender added a fee outside the regular schedule. Link the debit and statement, break out the amounts the lender identifies, and put the fee in the controller review queue with its effect on the rollforward.',
    handoff: 'The controller gets the lender and ledger reconciliation, the movement schedule, and each unresolved item with its source and proposed treatment. Treasury handles any missing lender clarification.',
    question: 'Can the schedule include a refinancing?',
    answer: 'It can show sourced payoff, new debt and payment activity as separate lines. Your controller determines the treatment of fees, old balances, and any related entries.',
    cta: 'Review your loan and debt schedules',
  },
  'sales-tax-data-support': {
    cta: 'Discuss activity statement evidence',
    title: 'Keep Australian activity statement evidence with its reporting period',
    example: 'An Australian business has a late supplier invoice and a payroll withholding adjustment near a reporting cutoff. Preserve the source dates and the workpaper previously approved for the period. Send the tax owner the affected transaction lines and unresolved classification questions before preparing the next period’s records.',
    handoff: 'The handoff can include bank and ledger tie-outs, GST transaction detail, relevant withholding totals, supporting documents, and a dated exceptions register for BAS or IAS review. Your authorized Australian tax adviser decides classifications, amendments and lodgment.',
    question: 'Can the bookkeeper prepare support for a BAS or IAS review?',
    answer: 'Yes, within your adviser’s instructions. Agree which statements, transaction periods and ledger accounts belong in the workpaper. The adviser decides what appears in the return and who lodges it.',
  },
  'month-end-close-support': {
    title: 'Close a month with one accrual still under review',
    example: 'A January expense invoice arrives after AP cutoff. The bookkeeper links the receiving evidence, flags the month affected, and drafts the accrual support beside the accounts already reconciled. The close calendar names the controller as approver and shows whether reporting can proceed while the entry is open.',
    handoff: 'The close packet includes reconciliations, proposed entries, source references, and an open-items list with owner and due date. Your controller approves entries and signs off on the period.',
    question: 'How are late invoices shown in the close packet?',
    answer: 'Separate accrual candidates and post-cutoff items from reconciled balances. Attach the invoice, date evidence, and reviewer decision for each material item.',
    cta: 'Scope a month-end close handoff',
  },
  'bookkeeping-cleanup-catch-up': {
    title: 'Recover an opening balance before coding the backlog',
    example: 'A three-month bank feed starts with a balance that does not agree with the last approved statement. The bookkeeper documents the difference and isolates the opening-period issue, then codes later transactions against the approved chart while keeping uncertain entries in a review queue.',
    handoff: 'The handoff includes a month-by-month backlog list, completed reconciliation files, unresolved source requests, and the first month ready for routine close. Your reviewer approves changes to opening balances.',
    question: 'Can cleanup and ongoing bookkeeping overlap?',
    answer: 'Yes, with a clear cutoff between routine work and historical corrections. Use the same source rules and track which balances still depend on the cleanup review.',
    cta: 'Discuss your bookkeeping backlog',
  },
  'accounts-payable-processing': {
    title: 'Build a payment packet when approvals are still open',
    example: 'A supplier sends invoices to two inboxes and one copy is already entered. The bookkeeper links the duplicate, checks the approved entry, and keeps it out of the payment candidate list until the reviewer confirms. Customer aging questions go to a separate receivables owner.',
    handoff: 'Your AP reviewer receives the staged bills, support and approval references, and a held-items log. The payment approver authorizes disbursement. Open customer balances stay visible in the AR follow-up report.',
    question: 'Can prepared payment runs include an unapproved bill?',
    answer: 'Show it in a separate held-items list with the missing approval and due date. Release only items cleared under your organization’s process.',
    cta: 'Review your accounts payable workflow',
  },
  'accounts-receivable-support': {
    title: 'Sort a partial payment before close',
    example: 'A customer payment covers several invoices but the remittance omits one number. The bookkeeper records the amount and source, prepares the supported applications, and keeps the unmatched remainder visible for the AR owner to resolve.',
    handoff: 'The close reviewer receives an aging report, dated invoice follow-up log, and cash application summary with links to remittances and unapplied cash. Your authorized owner approves credits and write-offs.',
    question: 'How are disputed invoices represented in aging?',
    answer: 'Keep the open amount visible and mark the dispute status, owner, evidence, and next follow-up in the report.',
    cta: 'Discuss an accounts receivable handoff',
  },
  'payroll-journal-preparation': {
    title: 'Tie payroll returns and benefit liabilities back to source reports',
    example: 'A quarterly payroll report and the general ledger show different tax liabilities after an adjustment. Prepare a quarter-by-quarter Form 941 tie-out and keep year-end W-2 comparison on a separate workpaper. For benefit and 401(k) liabilities, track deductions, employer contributions, provider invoices and remittances by payroll period so timing differences have an owner.',
    handoff: 'Send the draft entry, approved payroll reports, year-end and quarterly comparison, benefit expense and liability schedules, and unallocated payments. The controller approves entries. Payroll and tax owners confirm reportable wages, filings, and corrections.',
    question: 'What if a benefit balance differs from the provider invoice?',
    answer: 'Match payroll deductions and employer contributions to the provider period and actual remittance. Give the benefits owner missing enrollments, disputed charges or plan questions and give the controller any proposed entry.',
    cta: 'Review payroll journal preparation',
  },
  'daily-transaction-coding': {
    title: 'Code a mixed transaction without guessing the split',
    example: 'A supplier payment combines equipment and consumables. The bookkeeper uses the vendor invoice to code the supported lines against the chart of accounts, holds the unclear shipping allocation, and asks the owner for the approved rule.',
    handoff: 'Review a daily batch with account mappings, links to source documents, and a list of uncoded or uncertain entries. Your reviewer approves new mapping rules.',
    question: 'How do we prevent recurring category questions?',
    answer: 'Keep an owner-approved mapping register with a representative example for each rule. Route transactions outside a rule to the reviewer rather than creating a silent default.',
    cta: 'Discuss daily transaction coding',
  },
  'ecommerce-bookkeeping': {
    title: 'Tie one marketplace payout to orders, fees, and refunds',
    example: 'A payout includes sales and refunds from different order dates. The bookkeeper records channel-level totals, separates platform fees, and compares the marketplace statement with the bank deposit. The reviewer gets the outstanding timing differences instead of unexplained net revenue.',
    handoff: 'Send a channel payout reconciliation with clearing account balances, open marketplace items, and the cleanup entries proposed for review. Your controller approves reporting treatment.',
    question: 'Can you reconcile more than one storefront?',
    answer: 'Set separate source feeds and clearing accounts for each channel where appropriate. Use consistent payout periods so mismatches can be traced to the right statement.',
    cta: 'Review ecommerce bookkeeping scope',
  },
  'fixed-asset-register-support': {
    title: 'Record a new asset and document its review point',
    example: 'A purchase invoice includes equipment and installation. The preparer links the invoice and in-service evidence, adds the draft record, and flags the cost allocation for review before refreshing the depreciation schedule.',
    handoff: 'The close packet includes additions, disposals, asset references, and updated schedules based on your approved rules. The controller or CPA decides capitalization, depreciation treatment, and disposal entries.',
    question: 'Can assets be added before the in-service date is confirmed?',
    answer: 'Use a draft or pending record with the missing evidence. Let your reviewer confirm its status before including it in a posted schedule.',
    cta: 'Review your fixed asset register',
  },
  'receipt-expense-documentation': {
    title: 'Prepare an expense with missing receipt evidence',
    example: 'A card statement line has a merchant and date but no itemized receipt. The specialist checks the approved inbox and expense system, records the unmatched charge, and asks the named cardholder for documentation without changing the expense classification.',
    handoff: 'The reviewer receives receipts filed under the agreed naming rules, a statement-to-receipt index, and policy or evidence exceptions with follow-up dates.',
    question: 'What does the team do when a receipt remains unavailable?',
    answer: 'Keep the exception open and show the request history. Your expense owner determines whether alternative evidence is acceptable.',
    cta: 'Review your receipt documentation process',
  },
  'vendor-records-1099-support': {
    title: 'Prepare year-end vendor totals with a missing form flagged',
    example: 'A vendor appears under two names and one record has no W-9 attached. The bookkeeper compares approved vendor IDs and payment history, keeps the source documents restricted, and flags the duplicate and missing form before drafting the year-end totals.',
    handoff: 'AP and the tax reviewer receive the vendor status register, payment summary, and exceptions by vendor reference. Your tax owner decides reportability and filing treatment.',
    question: 'Who decides whether a supplier is reportable?',
    answer: 'Your tax owner applies the applicable rules. The bookkeeper prepares the documented groupings and highlights missing or conflicting records for review.',
    cta: 'Scope vendor records and year-end support',
  },
};
