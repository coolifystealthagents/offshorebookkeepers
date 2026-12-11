import { servicePhoto as existingPhoto } from '../service-photos';

const photos: Record<string, { src: string; alt: string }> = {
  'vendor-records-1099-support': { src: '/service-photography/vendor-records-1099-support.webp', alt: 'Bookkeeping colleague reviewing a vendor record' },
  'timesheet-employee-expense-support': { src: '/service-photography/timesheet-employee-expense-support.webp', alt: 'Office colleague reviewing expense paperwork' },
  'management-reporting-support': { src: '/service-photography/management-reporting-support.webp', alt: 'Bookkeeping team working on management reporting' },
  'cash-forecast-dashboard-support': { src: '/service-photography/cash-forecast-dashboard-support.webp', alt: 'Accounting colleague working with a report at a desk' },
  'audit-document-support': { src: '/service-photography/audit-document-support.webp', alt: 'Accounting staff organizing evidence for review' },
  'fixed-asset-register-support': { src: '/service-photography/fixed-asset-register-support.webp', alt: 'Bookkeeper checking source documents beside a computer' },
  'inventory-cost-data-support': { src: '/service-photography/inventory-cost-data-support.webp', alt: 'Finance worker comparing records at a workstation' },
  'job-costing-support': { src: '/service-photography/job-costing-support.webp', alt: 'Bookkeeping colleague preparing documents for review' },
  'sales-tax-data-support': { src: '/service-photography/sales-tax-data-support.webp', alt: 'Accounting team reviewing transaction records' },
  'client-invoice-preparation': { src: '/service-photography/client-invoice-preparation.webp', alt: 'Bookkeeping colleagues checking a document against workstation records' },
  'outsourced-loan-and-debt-schedule-bookkeeping-services': { src: '/service-photography/outsourced-loan-and-debt-schedule-bookkeeping-services.webp', alt: 'A finance colleague preparing records for review at a desk' },
};

export function servicePhoto(slug: string, group?: string) {
  return photos[slug] ?? existingPhoto(slug, group);
}
