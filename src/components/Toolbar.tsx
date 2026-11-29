import React, { useState, useRef, useEffect } from 'react';
import {
  Printer,
  Save,
  Check,
  FileText,
  ZoomIn,
  ZoomOut,
  Users,
  Layers,
  Store,
  History,
  BookmarkCheck,
  WifiOff,
  Wifi,
  Download,
  FileSpreadsheet,
  ArrowLeft,
  Menu,
  X,
  FilePlus2,
} from 'lucide-react';
import { AppPageView } from '../types';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWA';

interface ToolbarProps {
  onOpenIssuerModal: () => void;
  onPrint: () => void;
  onReset: () => void;
  onSaveIssuerDefault: () => void;
  onOpenCustomerModal: () => void;
  customerCount: number;
  onOpenHistoryModal: () => void;
  historyCount: number;
  onSaveInvoice: () => void;
  isInvoiceSaved?: boolean;
  zoom: number;
  onZoomChange: (zoom: number) => void;
  onOpenInvoiceNoModal?: () => void;
  currentInvoiceNo?: string;
  activePage?: AppPageView;
  onToggleQuotationPage?: () => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  onOpenIssuerModal,
  onPrint,
  onReset,
  onSaveIssuerDefault,
  onOpenCustomerModal,
  customerCount,
  onOpenHistoryModal,
  historyCount,
  onSaveInvoice,
  isInvoiceSaved,
  zoom,
  onZoomChange,
  onOpenInvoiceNoModal,
  currentInvoiceNo,
  activePage = 'INVOICE',
  onToggleQuotationPage,
}) => {
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [invoiceSaveSuccess, setInvoiceSaveSuccess] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const isOnline = useOnlineStatus();
  const { isInstallable, isInstalled, install } = usePWAInstall();

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  const handleSaveIssuerClick = () => {
    onSaveIssuerDefault();
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  const handleSaveInvoiceClick = () => {
    onSaveInvoice();
    setInvoiceSaveSuccess(true);
    setTimeout(() => setInvoiceSaveSuccess(false), 2500);
  };

  return (
    <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 py-3 shadow-xs">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Left: Hamburger Menu + App Title & Document status & Online/Offline status */}
        <div className="flex items-center gap-2.5 flex-wrap">
          {/* Hamburger Menu Dropdown */}
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-label="เปิดเมนูจัดการ"
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs sm:text-sm font-bold transition-colors shadow-2xs cursor-pointer ${
                isMenuOpen
                  ? 'bg-slate-900 border-slate-900 text-white'
                  : 'bg-white border-slate-300 text-slate-700 hover:bg-orange-50 hover:border-orange-400 hover:text-orange-700'
              }`}
              title="เมนูจัดการ (ประวัติย้อนหลัง, ฐานข้อมูลลูกค้า, แก้ไขข้อมูลร้าน)"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              <span className="hidden sm:inline">เมนู</span>
            </button>

            {isMenuOpen && (
              <div className="absolute left-0 top-full mt-2 w-72 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50">
                <div className="px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 mb-1">
                  จัดการข้อมูลและประวัติ
                </div>

                {/* Invoice History Button */}
                <button
                  type="button"
                  onClick={() => {
                    setIsMenuOpen(false);
                    onOpenHistoryModal();
                  }}
                  className="w-full px-3.5 py-2.5 text-left flex items-center justify-between hover:bg-orange-50 text-slate-700 hover:text-orange-700 text-sm font-semibold transition-colors cursor-pointer"
                  title="ดูประวัติใบกำกับภาษีที่บันทึกไว้ในเครื่อง"
                >
                  <span className="flex items-center gap-2.5">
                    <History className="w-4 h-4 text-orange-600 shrink-0" />
                    <span>ประวัติย้อนหลัง</span>
                  </span>
                  <span className="text-xs bg-orange-100 text-orange-800 font-mono px-2 py-0.5 rounded font-bold">
                    {historyCount}
                  </span>
                </button>

                {/* Customer Database Button */}
                <button
                  type="button"
                  onClick={() => {
                    setIsMenuOpen(false);
                    onOpenCustomerModal();
                  }}
                  className="w-full px-3.5 py-2.5 text-left flex items-center justify-between hover:bg-orange-50 text-slate-700 hover:text-orange-700 text-sm font-semibold transition-colors cursor-pointer"
                  title="จัดการฐานข้อมูลลูกค้า (บันทึก, แก้ไข, เพิ่มรายชื่อ)"
                >
                  <span className="flex items-center gap-2.5">
                    <Users className="w-4 h-4 text-orange-600 shrink-0" />
                    <span>ฐานข้อมูลลูกค้า</span>
                  </span>
                  <span className="text-xs bg-slate-100 text-slate-700 font-mono px-2 py-0.5 rounded font-bold">
                    {customerCount}
                  </span>
                </button>

                {/* Edit Issuer Info Button */}
                <button
                  type="button"
                  onClick={() => {
                    setIsMenuOpen(false);
                    onOpenIssuerModal();
                  }}
                  className="w-full px-3.5 py-2.5 text-left flex items-center gap-2.5 hover:bg-orange-50 text-slate-700 hover:text-orange-700 text-sm font-semibold transition-colors cursor-pointer"
                  title="แก้ไขข้อมูลร้านค้าผู้ออกใบกำกับภาษี (ชื่อ, ที่อยู่, เบอร์โทร, เลขผู้เสียภาษี)"
                >
                  <Store className="w-4 h-4 text-orange-600 shrink-0" />
                  <span>แก้ไขข้อมูลร้าน</span>
                </button>
              </div>
            )}
          </div>

          <div className="w-10 h-10 rounded-lg bg-orange-600 flex items-center justify-center text-white font-bold shadow-xs shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-bold text-slate-900 text-sm sm:text-base leading-tight">
                {activePage === 'QUOTATION'
                  ? 'ระบบออกใบเสนอราคา'
                  : 'ระบบออกใบกำกับภาษี / ใบเสร็จรับเงิน'}
              </h1>
              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-orange-100 text-orange-800 flex items-center gap-1">
                <Layers className="w-3.5 h-3.5 text-orange-600" />
                <span>{activePage === 'QUOTATION' ? 'ใบเสนอราคา (1 หน้า)' : 'พิมพ์ 2 หน้า'}</span>
              </span>

              {/* Offline / Online Status Badge */}
              {!isOnline ? (
                <span
                  className="text-xs font-bold px-2 py-0.5 rounded bg-amber-500 text-white flex items-center gap-1 shadow-2xs animate-pulse"
                  title="ทำงานในโหมดออฟไลน์: ไม่ต้องต่อเน็ต แก้ไขและพิมพ์ได้ตามปกติ"
                >
                  <WifiOff className="w-3.5 h-3.5" />
                  <span>โหมดออฟไลน์</span>
                </span>
              ) : (
                <span
                  className="hidden md:inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full"
                  title="ระบบรองรับการทำงานเต็มรูปแบบแม้ออฟไลน์ไม่มีอินเทอร์เน็ต"
                >
                  <Wifi className="w-3 h-3 text-emerald-600" />
                  <span>พร้อมใช้งานออฟไลน์</span>
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              {activePage === 'QUOTATION'
                ? 'QUOTATION GENERATOR (A4 PRINT READY)'
                : 'TAX INVOICE / RECEIPT GENERATOR (A4 PRINT READY)'}
            </p>
          </div>
        </div>

        {/* Center: PWA Install & Zoom */}
        <div className="flex flex-wrap items-center gap-2">
          {/* PWA Install Button when installable */}
          {!isInstalled && isInstallable && (
            <button
              type="button"
              onClick={install}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-sky-300 bg-sky-50 hover:bg-sky-100 hover:text-sky-900 text-xs sm:text-sm font-semibold text-sky-800 transition-colors shadow-2xs cursor-pointer"
              title="ติดตั้งแอพลงเครื่อง (คอมพิวเตอร์/แท็บเล็ต/มือถือ) เพื่อเปิดใช้งานออฟไลน์ได้โดยตรง"
            >
              <Download className="w-4 h-4 text-sky-600" />
              <span>ติดตั้งแอพ</span>
            </button>
          )}

          {/* Zoom controls for desktop preview */}
          <div className="hidden lg:inline-flex items-center gap-1.5 border border-slate-200 rounded-lg p-1 bg-white text-xs sm:text-sm">
            <button
              type="button"
              onClick={() => onZoomChange(Math.max(0.6, zoom - 0.1))}
              className="p-1 text-slate-500 hover:text-slate-900 rounded cursor-pointer"
              title="ย่อขนาดพรีวิว"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="w-12 text-center font-mono text-slate-700 font-semibold select-none text-xs sm:text-sm">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => onZoomChange(Math.min(1.2, zoom + 0.1))}
              className="p-1 text-slate-500 hover:text-slate-900 rounded cursor-pointer"
              title="ขยายขนาดพรีวิว"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* Separate Quotation Page Toggle Button */}
          {onToggleQuotationPage && (
            <button
              type="button"
              onClick={onToggleQuotationPage}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-semibold transition-all shadow-2xs cursor-pointer ${
                activePage === 'QUOTATION'
                  ? 'bg-slate-800 border-slate-800 text-white hover:bg-slate-900'
                  : 'bg-sky-50 border-sky-300 text-sky-800 hover:bg-sky-100 hover:border-sky-400'
              }`}
              title={
                activePage === 'QUOTATION'
                  ? 'กลับไปยังหน้าใบกำกับภาษี / ใบเสร็จรับเงิน'
                  : 'เปิดหน้าใบเสนอราคา (แยกต่างหาก)'
              }
            >
              {activePage === 'QUOTATION' ? (
                <>
                  <ArrowLeft className="w-4 h-4" />
                  <span>กลับหน้าใบกำกับภาษี</span>
                </>
              ) : (
                <>
                  <FileSpreadsheet className="w-4 h-4 text-sky-600" />
                  <span>ใบเสนอราคา</span>
                </>
              )}
            </button>
          )}

          {/* Save Completed Invoice Button (Invoice View) */}
          {activePage === 'INVOICE' && (
            <button
              type="button"
              onClick={handleSaveInvoiceClick}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-semibold transition-all shadow-2xs cursor-pointer ${
                invoiceSaveSuccess
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                  : isInvoiceSaved
                  ? 'bg-slate-50 border-slate-300 text-slate-700 hover:bg-orange-50 hover:border-orange-300 hover:text-orange-700'
                  : 'bg-amber-50 border-amber-300 text-amber-900 hover:bg-amber-100 hover:border-amber-400'
              }`}
              title="บันทึกใบกำกับภาษีใบนี้เก็บไว้ในเครื่องเป็นหลักฐาน"
            >
              {invoiceSaveSuccess ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>บันทึกสำเร็จ</span>
                </>
              ) : (
                <>
                  <BookmarkCheck className="w-4 h-4 text-orange-600" />
                  <span>{isInvoiceSaved ? 'บันทึกอีกครั้ง' : 'บันทึกเอกสาร'}</span>
                </>
              )}
            </button>
          )}

          {/* Save Issuer Defaults */}
          <button
            type="button"
            onClick={handleSaveIssuerClick}
            className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors shadow-2xs cursor-pointer"
            title="บันทึกข้อมูลชื่อร้าน ที่อยู่ เบอร์โทร โลโก้ เป็นค่าเริ่มต้นสำหรับใช้งานครั้งถัดไป"
          >
            {saveSuccess ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span className="text-emerald-700 font-semibold">จำข้อมูลร้านแล้ว</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4 text-slate-500" />
                <span>จำข้อมูลร้าน</span>
              </>
            )}
          </button>

          {/* New Bill / Clear Customer & Items button (Prominent CTA) */}
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-xs sm:text-sm font-bold transition-all shadow-sm hover:shadow cursor-pointer"
            title="เปิดบิลใหม่: ล้างข้อมูลลูกค้า/ผู้ซื้อและรายการสินค้า พร้อมรันเลขที่บิลถัดไป (+1) โดยคงข้อมูลผู้ขายไว้"
          >
            <FilePlus2 className="w-4 h-4" />
            <span>เปิดบิลใหม่</span>
          </button>

          {/* Print button */}
          <button
            type="button"
            onClick={onPrint}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-orange-600 hover:bg-orange-700 active:bg-orange-800 text-white text-xs sm:text-sm font-bold transition-all shadow-sm hover:shadow cursor-pointer"
            title="สั่งพิมพ์ออกกระดาษ A4 (พิมพ์ทั้งต้นฉบับและสำเนา รวม 2 หน้า) หรือบันทึกเป็น PDF"
          >
            <Printer className="w-4 h-4" />
            <span>พิมพ์เอกสาร</span>
          </button>
        </div>
      </div>
    </header>
  );
};

