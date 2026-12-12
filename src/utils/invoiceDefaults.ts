import { IssuerInfo, CustomerInfo, InvoiceMeta, InvoiceItem, VatMode, CalculationResult, QuotationMeta, QuotationDraft } from '../types';
import { getTodayISODate, getBEYear2Digit, formatThaiDate } from './dateFormatter';
import { numberToThaiBahtText } from './thaiBahtText';

export const DEFAULT_LOGO_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="100%" height="100%">
  <defs>
    <linearGradient id="tkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f97316"/>
      <stop offset="100%" stop-color="#ea580c"/>
    </linearGradient>
  </defs>
  <rect width="120" height="120" rx="16" fill="url(#tkGrad)"/>
  <circle cx="60" cy="60" r="48" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.4"/>
  <path d="M 36 36 L 84 36 M 60 36 L 60 84" stroke="#ffffff" stroke-width="8" stroke-linecap="round"/>
  <circle cx="78" cy="74" r="7" fill="#ffffff"/>
</svg>
`)}`;

export const DEFAULT_ISSUER: IssuerInfo = {
  name: 'บริษัท ทีเค กราฟิก แอนด์ พริ้นติ้ง จำกัด',
  address: '88/19 ถนนพระราม 9 แขวงห้วยขวาง เขตห้วยขวาง กรุงเทพมหานคร 10310',
  taxId: '0105562014892',
  branch: 'สำนักงานใหญ่',
  phone: '02-719-8999, 089-123-4567',
  facebook: 'TK Printing & Design',
  logoUrl: DEFAULT_LOGO_SVG,
};

export const SAMPLE_CUSTOMER: CustomerInfo = {
  name: 'บริษัท สยาม ฟู้ดส์ แอนด์ เบเวอเรจ จำกัด',
  contact: 'คุณวิภาวรรณ ศิริชัยพาณิชย์ (แผนกจัดซื้อ)',
  address: '142/5 ถนนสาทรใต้ แขวงยานนาวา เขตสาทร กรุงเทพฯ 10120',
  taxId: '0105558091234',
  branch: 'สำนักงานใหญ่',
  deliveryDate: getTodayISODate(),
};

export const INITIAL_CUSTOMER: CustomerInfo = {
  alias: '',
  name: '',
  contact: '',
  phone: '',
  address: '',
  taxId: '',
  branch: 'สำนักงานใหญ่',
  deliveryDate: getTodayISODate(),
};

export function generateInvoiceNumber(sequence = 21): string {
  const beYear = getBEYear2Digit();
  const seqStr = String(sequence).padStart(3, '0');
  return `TK${beYear} ${seqStr}`;
}

export const INITIAL_META: InvoiceMeta = {
  docType: 'ORIGINAL',
  invoiceNo: generateInvoiceNumber(21),
  poNo: '',
  jobName: '',
  docDate: getTodayISODate(),
  receiverName: '',
  receiverDate: formatThaiDate(getTodayISODate()),
  cashierName: 'สมใจ จิตรเพียร',
  cashierDate: formatThaiDate(getTodayISODate()),
  discount: 0,
};

export function generateQuotationNumber(sequence = 1): string {
  const beYear = getBEYear2Digit();
  const seqStr = String(sequence).padStart(3, '0');
  return `QT${beYear} ${seqStr}`;
}

export const INITIAL_QUOTATION_META: QuotationMeta = {
  quotationNo: generateQuotationNumber(1),
  docDate: getTodayISODate(),
  validityDays: '30 วัน',
  contactPerson: '',
  deliveryTerms: 'ภายใน 7-14 วัน หลังได้รับใบสั่งซื้อ',
  notes: '1. ราคานี้ยืนยันภายในกำหนดเวลาที่ระบุข้างต้น\n2. ชำระเงินมัดจำ 50% ก่อนเริ่มงาน และส่วนที่เหลือเมื่อส่งมอบงานเรียบร้อย',
  discount: 0,
  customerApproverName: '',
  customerApproverDate: '',
  quoterName: 'สมใจ จิตรเพียร',
  quoterDate: formatThaiDate(getTodayISODate()),
};

const LOCAL_STORAGE_QUOTATION_DRAFT_KEY = 'tk_quotation_draft_v1';
const LOCAL_STORAGE_LAST_QUOTATION_NO_KEY = 'tk_quotation_last_no_v1';

export function getLastQuotationNo(): string | null {
  try {
    const val = localStorage.getItem(LOCAL_STORAGE_LAST_QUOTATION_NO_KEY);
    return val && val.trim() ? val.trim() : null;
  } catch {
    return null;
  }
}

export function saveLastQuotationNo(quotationNo: string): void {
  try {
    if (quotationNo && quotationNo.trim()) {
      localStorage.setItem(LOCAL_STORAGE_LAST_QUOTATION_NO_KEY, quotationNo.trim());
    }
  } catch {
    // ignore
  }
}

export function loadQuotationDraft(): QuotationDraft | null {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_QUOTATION_DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.meta && parsed.customer && Array.isArray(parsed.items)) {
      return parsed as QuotationDraft;
    }
  } catch {
    // ignore
  }
  return null;
}

export function saveQuotationDraft(draft: QuotationDraft): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_QUOTATION_DRAFT_KEY, JSON.stringify(draft));
  } catch {
    // ignore
  }
}

export const INITIAL_ITEMS: InvoiceItem[] = [
  {
    id: '1',
    description: '',
    quantity: 0,
    unitPrice: 0,
    amount: 0,
  },
];

export const SAMPLE_ITEMS: InvoiceItem[] = [
  {
    id: '1',
    description: 'พิมพ์สติ๊กเกอร์ PP ขาวด้าน ไดคัท 100% กันน้ำ ขนาด 5x5 ซม. (500 ดวง/ม้วน)',
    quantity: 10,
    unitPrice: 280.0,
    amount: 2800.0,
  },
  {
    id: '2',
    description: 'งานออกแบบและจัดทำไฟล์สำหรับพิมพ์บรรจุภัณฑ์กล่องลูกฟูก (Artwork Master)',
    quantity: 1,
    unitPrice: 1500.0,
    amount: 1500.0,
  },
  {
    id: '3',
    description: 'พิมพ์โบรชัวร์แนะนำสินค้าพรีเมียม 4 สี 2 หน้า กระดาษอาร์ตการ์ด 260 แกรม',
    quantity: 500,
    unitPrice: 4.5,
    amount: 2250.0,
  },
  {
    id: '4',
    description: 'บริการจัดส่งสินค้าด่วนโดยพนักงานจัดส่ง (Delivery Service)',
    quantity: 1,
    unitPrice: 150.0,
    amount: 150.0,
  },
];

const LOCAL_STORAGE_ISSUER_KEY = 'tk_invoice_default_issuer_v1';
const LOCAL_STORAGE_COUNTER_KEY = 'tk_invoice_counter_v1';
export const LOCAL_STORAGE_INVOICE_SETTINGS_KEY = 'tk_invoice_number_settings_v1';
export const LOCAL_STORAGE_LAST_SAVED_PRINTED_KEY = 'tk_invoice_last_saved_or_printed_v1';
export const LOCAL_STORAGE_LAST_USER_INVOICE_NO_KEY = 'tk_invoice_last_user_invoice_no_v1';

export function getLastUserInvoiceNo(): string | null {
  try {
    const val = localStorage.getItem(LOCAL_STORAGE_LAST_USER_INVOICE_NO_KEY);
    return val && val.trim() ? val.trim() : null;
  } catch {
    return null;
  }
}

export function saveLastUserInvoiceNo(invoiceNo: string): void {
  try {
    if (invoiceNo && invoiceNo.trim()) {
      localStorage.setItem(LOCAL_STORAGE_LAST_USER_INVOICE_NO_KEY, invoiceNo.trim());
    }
  } catch {
    // ignore
  }
}

export interface InvoiceNumberSettings {
  prefix: string; // e.g. "TK"
  autoBEYear: boolean; // if true, adds 2-digit Buddhist year e.g. "69 "
  startingNumber: number; // e.g. 21
  paddingDigits: number; // e.g. 3 -> "021"
  customTemplate?: string; // custom full invoice number e.g. "TK69 021"
}

export const DEFAULT_INVOICE_SETTINGS: InvoiceNumberSettings = {
  prefix: 'TK',
  autoBEYear: true,
  startingNumber: 21,
  paddingDigits: 3,
  customTemplate: 'TK69 021',
};

export function loadInvoiceNumberSettings(): InvoiceNumberSettings {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_INVOICE_SETTINGS_KEY);
    if (raw) {
      return { ...DEFAULT_INVOICE_SETTINGS, ...JSON.parse(raw) };
    }
  } catch {
    // fallback
  }
  return DEFAULT_INVOICE_SETTINGS;
}

export function saveInvoiceNumberSettings(settings: InvoiceNumberSettings): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_INVOICE_SETTINGS_KEY, JSON.stringify(settings));
  } catch (err) {
    console.error('Failed to save invoice number settings to localStorage', err);
  }
}

export function formatInvoiceNumberFromSettings(settings: InvoiceNumberSettings, seq?: number): string {
  if (settings.customTemplate && settings.customTemplate.trim()) {
    return settings.customTemplate.trim();
  }
  const sequence = seq ?? settings.startingNumber;
  const seqStr = String(sequence).padStart(settings.paddingDigits, '0');
  if (settings.autoBEYear) {
    const beYear = getBEYear2Digit();
    return `${settings.prefix}${beYear} ${seqStr}`;
  }
  return `${settings.prefix}${seqStr}`;
}

export function getDefaultInvoiceNumber(): string {
  const lastUserNo = getLastUserInvoiceNo();
  if (lastUserNo) {
    return lastUserNo;
  }
  const lastSavedOrPrinted = getLastSavedOrPrintedInvoiceNo();
  if (lastSavedOrPrinted) {
    return lastSavedOrPrinted;
  }
  const settings = loadInvoiceNumberSettings();
  return formatInvoiceNumberFromSettings(settings);
}

/**
 * Increment invoice number by +1 regardless of custom format.
 * Examples:
 *   "TK69 021" -> "TK69 022"
 *   "INV-2569/009" -> "INV-2569/010"
 *   "A-001" -> "A-002"
 */
export function incrementInvoiceNumber(current: string): string {
  if (!current || !current.trim()) {
    return getDefaultInvoiceNumber();
  }

  const trimmed = current.trim();

  // Match trailing sequence of digits
  const match = trimmed.match(/^(.*?)(\d+)$/);
  if (match) {
    const prefix = match[1];
    const digits = match[2];
    const nextNum = parseInt(digits, 10) + 1;
    // preserve padding length of the matched digits
    const padded = String(nextNum).padStart(digits.length, '0');
    return `${prefix}${padded}`;
  }

  // If ends with a space-separated number
  const tokens = trimmed.split(' ');
  const lastToken = tokens[tokens.length - 1];
  if (/^\d+$/.test(lastToken)) {
    const nextNum = parseInt(lastToken, 10) + 1;
    tokens[tokens.length - 1] = String(nextNum).padStart(lastToken.length, '0');
    return tokens.join(' ');
  }

  // Fallback
  return `${trimmed} 001`;
}

/**
 * Determine the latest saved invoice number from history records.
 * Picks the active series prefix (from the record with the newest docDate / savedAt),
 * then returns the highest trailing sequence number within that prefix.
 */
export function getLatestSavedInvoiceNo(
  records: Array<{ invoiceNo: string; docDate?: string; savedAt?: string }>
): string | null {
  if (!records || records.length === 0) return null;

  const valid = records.filter(
    (r) => r.invoiceNo && r.invoiceNo.trim() && r.invoiceNo.trim() !== 'TK-UNNAMED'
  );
  if (valid.length === 0) return null;

  const parsed = valid
    .map((r) => {
      const trimmed = r.invoiceNo.trim();
      const match = trimmed.match(/^(.*?)(\d+)$/);
      if (!match) return null;
      return {
        raw: trimmed,
        prefix: match[1],
        num: parseInt(match[2], 10),
        docDate: r.docDate || '',
        savedTime: r.savedAt ? new Date(r.savedAt).getTime() || 0 : 0,
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  if (parsed.length === 0) {
    return valid[0].invoiceNo.trim();
  }

  // Find active series prefix using newest docDate (tie-break by savedAt)
  const sortedByRecency = [...parsed].sort((a, b) => {
    const dateCmp = b.docDate.localeCompare(a.docDate);
    if (dateCmp !== 0) return dateCmp;
    return b.savedTime - a.savedTime;
  });

  const activePrefix = sortedByRecency[0].prefix;
  const sameSeries = parsed.filter((item) => item.prefix === activePrefix);

  let best = sameSeries[0];
  for (const item of sameSeries) {
    if (item.num > best.num) {
      best = item;
    }
  }

  return best.raw;
}

export function getLastSavedOrPrintedInvoiceNo(): string | null {
  try {
    return localStorage.getItem(LOCAL_STORAGE_LAST_SAVED_PRINTED_KEY);
  } catch {
    return null;
  }
}

export function setLastSavedOrPrintedInvoiceNo(invoiceNo: string): void {
  try {
    if (invoiceNo && invoiceNo.trim()) {
      localStorage.setItem(LOCAL_STORAGE_LAST_SAVED_PRINTED_KEY, invoiceNo.trim());
    }
  } catch {
    // ignore
  }
}

export function loadSavedIssuer(): IssuerInfo {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_ISSUER_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...DEFAULT_ISSUER, ...parsed };
    }
  } catch {
    // fallback
  }
  return DEFAULT_ISSUER;
}

export function saveIssuerAsDefault(issuer: IssuerInfo): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_ISSUER_KEY, JSON.stringify(issuer));
  } catch (err) {
    console.error('Failed to save issuer info to localStorage', err);
  }
}

export function getNextInvoiceNumber(): string {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_COUNTER_KEY);
    const count = raw ? parseInt(raw, 10) + 1 : 22;
    localStorage.setItem(LOCAL_STORAGE_COUNTER_KEY, String(count));
    return generateInvoiceNumber(count);
  } catch {
    return generateInvoiceNumber(22);
  }
}

/**
 * Calculates totals according to user rules (including optional discount):
 * Mode 1: "NO_VAT":
 *   VAT = 0, Net Total = afterDiscountSubtotal
 * Mode 2: "+VAT" (Price in table does not include tax):
 *   VAT = afterDiscountSubtotal * 7%
 *   Net Total = afterDiscountSubtotal + VAT
 * Mode 3: "-VAT" (Price in table already includes tax):
 *   Pre-tax subtotal = afterDiscountSubtotal / 1.07
 *   VAT = afterDiscountSubtotal - pre-tax subtotal
 *   Net Total = afterDiscountSubtotal
 */
export function calculateInvoice(
  items: InvoiceItem[],
  vatMode: VatMode,
  discount: number = 0
): CalculationResult {
  const rawSubtotal = items.reduce((sum, item) => {
    const lineAmount = (Number(item.quantity) || 0) * (Number(item.unitPrice) || 0);
    return sum + lineAmount;
  }, 0);

  const subtotal = Math.round(rawSubtotal * 100) / 100;
  const parsedDiscount = Math.max(0, Math.round((Number(discount) || 0) * 100) / 100);
  const discountAmount = Math.min(parsedDiscount, subtotal);
  const afterDiscountSubtotal = Math.max(0, Math.round((subtotal - discountAmount) * 100) / 100);

  let vatAmount = 0;
  let netTotal = afterDiscountSubtotal;
  let preTaxSubtotal = afterDiscountSubtotal;

  if (vatMode === 'NO_VAT') {
    vatAmount = 0;
    netTotal = afterDiscountSubtotal;
    preTaxSubtotal = afterDiscountSubtotal;
  } else if (vatMode === 'ADD_VAT') {
    vatAmount = Math.round(afterDiscountSubtotal * 0.07 * 100) / 100;
    netTotal = Math.round((afterDiscountSubtotal + vatAmount) * 100) / 100;
    preTaxSubtotal = afterDiscountSubtotal;
  } else if (vatMode === 'INC_VAT') {
    // "-VAT" mode: Table prices already include VAT
    // pre-tax subtotal = afterDiscountSubtotal / 1.07
    preTaxSubtotal = Math.round((afterDiscountSubtotal / 1.07) * 100) / 100;
    vatAmount = Math.round((afterDiscountSubtotal - preTaxSubtotal) * 100) / 100;
    netTotal = afterDiscountSubtotal;
  }

  const thaiBahtText = numberToThaiBahtText(netTotal);

  return {
    subtotal,
    discountAmount,
    afterDiscountSubtotal,
    vatRate: 7,
    vatAmount,
    netTotal,
    preTaxSubtotal,
    thaiBahtText,
  };
}
