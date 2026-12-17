import React, { useState } from 'react';
import { 
  Eye, 
  ZoomIn, 
  ZoomOut, 
  RotateCw, 
  Download, 
  Printer, 
  Maximize2, 
  Minimize2, 
  FileText, 
  Image as ImageIcon, 
  QrCode, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles, 
  Smartphone, 
  ChevronLeft, 
  ChevronRight,
  Layers,
  Search
} from 'lucide-react';
import { Invoice } from '../../types';
import { useTranslation } from 'react-i18next';
import { useCountry } from '../../context/CountryContext';

interface InvoicePDFPreviewProps {
  invoice: Invoice;
  zoomLevel: number;
  setZoomLevel: React.Dispatch<React.SetStateAction<number>>;
  rotation: number;
  setRotation: React.Dispatch<React.SetStateAction<number>>;
  activeField?: string | null;
  onSelectField?: (field: string) => void;
  isPhoneSimulated?: boolean;
  setIsPhoneSimulated?: (val: boolean) => void;
}

export const InvoicePDFPreview: React.FC<InvoicePDFPreviewProps> = ({
  invoice,
  zoomLevel,
  setZoomLevel,
  rotation,
  setRotation,
  activeField,
  onSelectField,
  isPhoneSimulated = false,
  setIsPhoneSimulated
}) => {
  const { t, i18n } = useTranslation();
  const { country, formatCurrency } = useCountry();

  const [viewMode, setViewMode] = useState<'pdf' | 'scan'>('pdf');
  const [showOcrOverlay, setShowOcrOverlay] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 1;

  const isRtl = i18n.language === 'ar';

  const handlePrint = () => {
    window.print();
  };

  const currentCountryName = isRtl ? country.nameAr : country.nameEn;
  const currentTaxAuth = isRtl ? country.taxAuthorityAr : country.taxAuthorityEn;

  // Render mock e-invoice QR code
  const qrSvg = (
    <div className="w-20 h-20 bg-white p-1.5 border border-gray-300 rounded-md shadow-xs flex flex-col items-center justify-center shrink-0">
      <QrCode size={56} className="text-gray-900" />
      <span className="text-[8px] font-bold text-gray-500 mt-0.5 tracking-tighter">
        {country.code}-TAX-{invoice.invoiceNumber.slice(-4)}
      </span>
    </div>
  );

  const documentContent = (
    <div className="w-full flex flex-col items-center">
      {viewMode === 'pdf' ? (
        /* Render Mock A4 PDF Document */
        <div 
          className={`bg-white border border-gray-300 shadow-2xl rounded-sm p-6 sm:p-8 text-gray-900 transition-transform duration-200 origin-top ${
            isPhoneSimulated ? 'max-w-[340px] text-[11px]' : 'w-full max-w-[595px] min-h-[750px] text-xs'
          }`}
          style={{ transform: `scale(${zoomLevel / 100}) rotate(${rotation}deg)` }}
        >
          {/* PDF Official Header */}
          <div className="border-b-2 border-[#FF6B00] pb-4 mb-4 flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FF6B00] to-[#D4AF37] text-white flex items-center justify-center font-extrabold text-sm">
                  F
                </div>
                <div>
                  <h3 className="font-extrabold text-sm sm:text-base text-gray-900 tracking-tight leading-tight">
                    {invoice.supplierName}
                  </h3>
                  <p className="text-[10px] text-gray-500">{invoice.supplierAddress || 'Cairo Business Park, Building 4B'}</p>
                </div>
              </div>

              <div className="mt-3 space-y-0.5 text-[10px] text-gray-600">
                <p><strong>{isRtl ? 'الرقم الضريبي' : 'Tax Reg / TRN'}:</strong> <span className="font-mono font-bold text-gray-900">{invoice.supplierTaxId}</span></p>
                <p><strong>{isRtl ? 'الهيئة الضريبية' : 'Tax Authority'}:</strong> {currentTaxAuth} ({currentCountryName})</p>
                <p><strong>{isRtl ? 'فرع الشركة' : 'Branch'}:</strong> {invoice.branch || 'Main HQ Office'}</p>
              </div>
            </div>

            <div className="text-right flex flex-col items-end shrink-0">
              <span className="px-2.5 py-1 rounded bg-[#FF6B00]/10 text-[#FF6B00] font-black text-[10px] tracking-wider uppercase border border-[#FF6B00]/30 mb-2">
                {isRtl ? 'فاتورة ضريبية رسمية' : 'OFFICIAL TAX INVOICE'}
              </span>
              <p className="font-extrabold text-sm text-gray-900">#{invoice.invoiceNumber}</p>
              <p className="text-[10px] text-gray-500 mt-0.5">{isRtl ? 'تاريخ الإصدار' : 'Issue Date'}: {invoice.invoiceDate}</p>
              <p className="text-[10px] text-gray-500">{isRtl ? 'تاريخ الاستحقاق' : 'Due Date'}: {invoice.dueDate}</p>
            </div>
          </div>

          {/* Billed To / Company info */}
          <div className="bg-[#FFF9F3] border border-[#EFE6DD] rounded-lg p-3 mb-4 flex items-center justify-between text-[11px]">
            <div>
              <span className="text-[9px] uppercase font-bold text-gray-400">{isRtl ? 'الفاتورة موجهة إلى' : 'Billed To Customer'}</span>
              <p className="font-bold text-gray-900 text-xs">Acme Middle East Ltd.</p>
              <p className="text-[10px] text-gray-500">Commercial Reg: 1010398421 | VAT: {country.code}-8849201</p>
            </div>
            <div className="text-right">
              <span className="text-[9px] uppercase font-bold text-gray-400">{isRtl ? 'طريقة الدفع' : 'Payment Method'}</span>
              <p className="font-bold text-emerald-700">Bank Transfer / Wire</p>
            </div>
          </div>

          {/* Line Items Table */}
          <div className="mb-4 overflow-x-auto">
            <table className="w-full text-left text-[11px] border-collapse">
              <thead>
                <tr className="bg-gray-100 border-y border-gray-300 text-gray-700 font-bold text-[10px]">
                  <th className="py-1.5 px-2">#</th>
                  <th className="py-1.5 px-2">{isRtl ? 'الوصف' : 'Item Description'}</th>
                  <th className="py-1.5 px-2 text-center">{isRtl ? 'الكمية' : 'Qty'}</th>
                  <th className="py-1.5 px-2 text-right">{isRtl ? 'السعر' : 'Unit Price'}</th>
                  <th className="py-1.5 px-2 text-right">{isRtl ? 'الضريبة' : 'VAT'} ({country.vatRate}%)</th>
                  <th className="py-1.5 px-2 text-right">{isRtl ? 'الإجمالي' : 'Total'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {invoice.lineItems && invoice.lineItems.length > 0 ? (
                  invoice.lineItems.map((item, idx) => (
                    <tr key={item.id || idx} className="hover:bg-amber-50/50">
                      <td className="py-1.5 px-2 text-gray-400 font-mono text-[10px]">{idx + 1}</td>
                      <td className="py-1.5 px-2 font-medium text-gray-900">{item.description}</td>
                      <td className="py-1.5 px-2 text-center text-gray-700">{item.quantity}</td>
                      <td className="py-1.5 px-2 text-right text-gray-700">{formatCurrency(item.unitPrice)}</td>
                      <td className="py-1.5 px-2 text-right text-gray-600">{formatCurrency(item.vatAmount)}</td>
                      <td className="py-1.5 px-2 text-right font-bold text-gray-900">{formatCurrency(item.amount)}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td className="py-1.5 px-2 font-mono text-[10px]">1</td>
                    <td className="py-1.5 px-2 font-medium text-gray-900">{invoice.supplierName} Corporate Supply Services</td>
                    <td className="py-1.5 px-2 text-center text-gray-700">1</td>
                    <td className="py-1.5 px-2 text-right text-gray-700">{formatCurrency(invoice.subtotal)}</td>
                    <td className="py-1.5 px-2 text-right text-gray-600">{formatCurrency(invoice.vatAmount)}</td>
                    <td className="py-1.5 px-2 text-right font-bold text-gray-900">{formatCurrency(invoice.totalAmount)}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Totals & QR Code Section */}
          <div className="pt-3 border-t border-gray-300 flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              {qrSvg}
              <div className="space-y-1 text-[9px] text-gray-500">
                <p className="font-bold text-gray-800 flex items-center gap-1">
                  <CheckCircle2 size={12} className="text-emerald-600" />
                  {isRtl ? 'مطابق لمتطلبات الفوترة الإلكترونية' : 'E-Invoicing Compliant'}
                </p>
                <p>{isRtl ? 'كود التوثيق المشفر' : 'Cryptographic Stamp Verified'}</p>
                <p className="font-mono text-[8px] text-gray-400">HASH: 8f3a9b1c2e4f5a6b7c8d</p>
              </div>
            </div>

            <div className="w-48 space-y-1 text-[11px]">
              <div className="flex justify-between text-gray-600">
                <span>{isRtl ? 'المبلغ الخاضع للضريبة' : 'Taxable Subtotal'}:</span>
                <span className="font-semibold text-gray-900">{formatCurrency(invoice.subtotal)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>{isRtl ? 'ضريبة القيمة المضافة' : 'VAT'} ({country.vatRate}%):</span>
                <span className="font-semibold text-gray-900">{formatCurrency(invoice.vatAmount)}</span>
              </div>
              <div className="flex justify-between pt-1.5 border-t border-gray-300 text-xs font-black text-[#FF6B00]">
                <span>{isRtl ? 'المبلغ الإجمالي' : 'Total Amount'}:</span>
                <span>{formatCurrency(invoice.totalAmount)}</span>
              </div>
            </div>
          </div>

          {/* Footer watermark seal & page number */}
          <div className="mt-8 pt-3 border-t border-gray-200 flex items-center justify-between text-[9px] text-gray-400">
            <span className="font-bold text-gray-500">FatooraAI Certified Document Engine v3.2</span>
            <span>{isRtl ? 'صفحة 1 من 1' : 'Page 1 of 1'}</span>
          </div>
        </div>
      ) : (
        /* Render Original Scanned Image Canvas */
        <div 
          className="relative transition-transform duration-200 origin-center flex flex-col items-center max-w-full"
          style={{ transform: `scale(${zoomLevel/100}) rotate(${rotation}deg)` }}
        >
          <img
            src={invoice.fileUrl}
            alt={invoice.fileName}
            className="max-h-[600px] object-contain rounded-lg shadow-xl border border-gray-300"
          />

          {/* OCR Bounding Boxes Overlay */}
          {showOcrOverlay && (
            <>
              {/* Supplier Name Bounding Box */}
              <div 
                onClick={() => onSelectField?.('supplierName')}
                className={`absolute top-[8%] left-[10%] right-[30%] h-8 border-2 rounded cursor-pointer transition-all ${
                  activeField === 'supplierName'
                    ? 'border-[#FF6B00] bg-[#FF6B00]/25 shadow-lg scale-102 ring-2 ring-[#FF6B00]/50'
                    : 'border-amber-500 bg-amber-500/15 hover:bg-amber-500/30'
                }`}
              >
                <span className="absolute -top-4 left-0 bg-[#FF6B00] text-white text-[9px] font-bold px-1.5 py-0.2 rounded shadow-xs">
                  Supplier: {invoice.supplierName} ({invoice.confidenceScores?.supplierName || 98}%)
                </span>
              </div>

              {/* Invoice Number Bounding Box */}
              <div 
                onClick={() => onSelectField?.('invoiceNumber')}
                className={`absolute top-[8%] right-[8%] w-[25%] h-8 border-2 rounded cursor-pointer transition-all ${
                  activeField === 'invoiceNumber'
                    ? 'border-[#FF6B00] bg-[#FF6B00]/25 shadow-lg scale-102 ring-2 ring-[#FF6B00]/50'
                    : 'border-blue-500 bg-blue-500/15 hover:bg-blue-500/30'
                }`}
              >
                <span className="absolute -top-4 right-0 bg-blue-600 text-white text-[9px] font-bold px-1.5 py-0.2 rounded shadow-xs">
                  Inv #: {invoice.invoiceNumber}
                </span>
              </div>

              {/* Tax ID Bounding Box */}
              <div 
                onClick={() => onSelectField?.('supplierTaxId')}
                className={`absolute top-[18%] left-[10%] w-[45%] h-6 border-2 rounded cursor-pointer transition-all ${
                  activeField === 'supplierTaxId'
                    ? 'border-[#FF6B00] bg-[#FF6B00]/25 shadow-lg ring-2 ring-[#FF6B00]/50'
                    : 'border-purple-500 bg-purple-500/15 hover:bg-purple-500/30'
                }`}
              >
                <span className="absolute -top-4 left-0 bg-purple-600 text-white text-[9px] font-bold px-1.5 py-0.2 rounded shadow-xs">
                  Tax ID: {invoice.supplierTaxId}
                </span>
              </div>

              {/* Total Amount Bounding Box */}
              <div 
                onClick={() => onSelectField?.('totalAmount')}
                className={`absolute bottom-[10%] right-[8%] w-[35%] h-10 border-2 rounded cursor-pointer transition-all ${
                  activeField === 'totalAmount'
                    ? 'border-emerald-600 bg-emerald-600/30 shadow-lg ring-2 ring-emerald-500'
                    : 'border-emerald-500 bg-emerald-500/20 hover:bg-emerald-500/35'
                }`}
              >
                <span className="absolute -top-4 right-0 bg-emerald-600 text-white text-[9px] font-bold px-1.5 py-0.2 rounded shadow-xs">
                  Total: {formatCurrency(invoice.totalAmount)}
                </span>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );

  return (
    <div className="bg-white border border-[#EFE6DD] rounded-[18px] shadow-xs flex flex-col justify-between overflow-hidden">
      
      {/* Document Viewer Header Bar */}
      <div className="p-3 bg-[#FFF9F3] border-b border-[#EFE6DD] flex flex-wrap items-center justify-between gap-2 text-xs">
        
        {/* Mode Selector Tabs (Mock PDF vs Raw Scan Image) */}
        <div className="flex items-center gap-1 bg-white border border-[#EFE6DD] p-1 rounded-[10px]">
          <button
            onClick={() => setViewMode('pdf')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-[7px] font-bold text-xs transition-colors ${
              viewMode === 'pdf'
                ? 'bg-[#FF6B00] text-white shadow-xs'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            <FileText size={14} />
            <span>{isRtl ? 'معاينة PDF الرقمية' : 'PDF Document'}</span>
          </button>

          <button
            onClick={() => setViewMode('scan')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-[7px] font-bold text-xs transition-colors ${
              viewMode === 'scan'
                ? 'bg-[#FF6B00] text-white shadow-xs'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
            }`}
          >
            <ImageIcon size={14} />
            <span>{isRtl ? 'المستند الممسوح' : 'Original Scan'}</span>
          </button>
        </div>

        {/* Toolbar Action Buttons */}
        <div className="flex items-center gap-1.5 flex-wrap">
          
          {/* Zoom Controls */}
          <div className="flex items-center gap-1 bg-white border border-[#EFE6DD] p-1 rounded-[8px]">
            <button
              onClick={() => setZoomLevel(prev => Math.max(50, prev - 15))}
              className="p-1 hover:bg-gray-100 rounded text-gray-600"
              title={isRtl ? 'تصغير' : 'Zoom Out'}
            >
              <ZoomOut size={13} />
            </button>
            <span className="text-[10px] font-bold text-gray-700 w-9 text-center">{zoomLevel}%</span>
            <button
              onClick={() => setZoomLevel(prev => Math.min(200, prev + 15))}
              className="p-1 hover:bg-gray-100 rounded text-gray-600"
              title={isRtl ? 'تكبير' : 'Zoom In'}
            >
              <ZoomIn size={13} />
            </button>
            <button
              onClick={() => setRotation(prev => (prev + 90) % 360)}
              className="p-1 hover:bg-gray-100 rounded text-gray-600 border-l border-gray-200"
              title={isRtl ? 'تدوير' : 'Rotate'}
            >
              <RotateCw size={13} />
            </button>
          </div>

          {/* OCR Box Highlight Toggle */}
          {viewMode === 'scan' && (
            <button
              onClick={() => setShowOcrOverlay(!showOcrOverlay)}
              className={`px-2 py-1 rounded-[8px] border text-[11px] font-bold flex items-center gap-1 transition-colors ${
                showOcrOverlay
                  ? 'bg-amber-50 text-amber-800 border-amber-300'
                  : 'bg-white text-gray-600 border-[#EFE6DD]'
              }`}
              title="Toggle OCR Bounding Boxes"
            >
              <Layers size={13} className="text-[#FF6B00]" />
              <span className="hidden sm:inline">{isRtl ? 'تحديد OCR' : 'OCR Boxes'}</span>
            </button>
          )}

          {/* Phone Frame Simulator Check Toggle */}
          {setIsPhoneSimulated && (
            <button
              onClick={() => setIsPhoneSimulated(!isPhoneSimulated)}
              className={`px-2.5 py-1 rounded-[8px] border text-[11px] font-bold flex items-center gap-1 transition-colors ${
                isPhoneSimulated
                  ? 'bg-indigo-600 text-white border-indigo-700 shadow-xs'
                  : 'bg-white text-gray-700 border-[#EFE6DD] hover:border-indigo-400'
              }`}
              title="Check how the PDF preview scales on Mobile Phone screen size"
            >
              <Smartphone size={13} />
              <span className="hidden sm:inline">{isRtl ? 'شاشة الهاتف' : 'Phone Size Check'}</span>
            </button>
          )}

          {/* Print & Fullscreen Buttons */}
          <button
            onClick={handlePrint}
            className="p-1.5 bg-white border border-[#EFE6DD] hover:border-[#FF6B00] rounded-[8px] text-gray-700 transition-colors"
            title={isRtl ? 'طباعة PDF' : 'Print PDF'}
          >
            <Printer size={14} />
          </button>

          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-1.5 bg-white border border-[#EFE6DD] hover:border-[#FF6B00] rounded-[8px] text-gray-700 transition-colors"
            title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen PDF View'}
          >
            {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          </button>
        </div>
      </div>

      {/* Main Preview Workspace Canvas Area */}
      <div className={`bg-[#F4EFEA] p-4 flex items-center justify-center overflow-auto min-h-[520px] max-h-[680px] relative ${
        isPhoneSimulated ? 'py-8' : ''
      }`}>
        {/* If Phone Simulation is ON, render inside an iPhone Frame */}
        {isPhoneSimulated ? (
          <div className="w-[360px] bg-gray-900 p-3 rounded-[36px] shadow-2xl border-4 border-gray-700 relative flex flex-col items-center">
            {/* Phone Notch */}
            <div className="w-28 h-4 bg-gray-800 rounded-b-xl mb-2 flex items-center justify-center">
              <div className="w-10 h-1 bg-gray-600 rounded-full"></div>
            </div>

            {/* Screen Viewport */}
            <div className="w-full bg-[#FFF9F3] rounded-[24px] overflow-y-auto max-h-[580px] p-2 flex flex-col items-center">
              <div className="w-full bg-white border border-[#EFE6DD] p-2 rounded-xl mb-2 text-[10px] text-center font-bold text-[#FF6B00]">
                📱 Mobile Phone Viewport (360px)
              </div>
              {documentContent}
            </div>

            {/* Phone Home Bar */}
            <div className="w-24 h-1 bg-gray-600 rounded-full mt-2"></div>
          </div>
        ) : (
          documentContent
        )}
      </div>

      {/* Document Footer Status & Page Bar */}
      <div className="p-2.5 bg-[#FFF9F3] border-t border-[#EFE6DD] flex items-center justify-between text-[11px] text-gray-600">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-gray-900">{invoice.fileName}</span>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">
            {isRtl ? 'جاهز للتدقيق' : 'Ready for Audit'}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <button 
              disabled={currentPage <= 1}
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              className="p-1 disabled:opacity-30 text-gray-500 hover:text-gray-900"
            >
              <ChevronLeft size={14} />
            </button>
            <span className="font-bold text-gray-800 text-[10px]">
              {currentPage} / {totalPages}
            </span>
            <button 
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              className="p-1 disabled:opacity-30 text-gray-500 hover:text-gray-900"
            >
              <ChevronRight size={14} />
            </button>
          </div>

          <a
            href={invoice.fileUrl}
            target="_blank"
            rel="noreferrer"
            className="text-[#FF6B00] font-bold hover:underline flex items-center gap-1"
          >
            <Download size={13} />
            <span className="hidden sm:inline">{isRtl ? 'تحميل' : 'Download'}</span>
          </a>
        </div>
      </div>

      {/* Fullscreen Overlay Modal */}
      {isFullscreen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between bg-white/10 p-3 rounded-xl text-white">
            <span className="font-bold text-sm flex items-center gap-2">
              <FileText className="text-[#FF6B00]" size={18} />
              {invoice.supplierName} - Invoice #{invoice.invoiceNumber} (PDF Fullscreen View)
            </span>
            <button
              onClick={() => setIsFullscreen(false)}
              className="px-3 py-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-white font-bold text-xs"
            >
              Close Fullscreen
            </button>
          </div>

          <div className="flex-1 overflow-auto my-4 flex items-center justify-center">
            {documentContent}
          </div>

          <div className="text-center text-xs text-gray-400">
            Press ESC or click button above to exit full screen inspection.
          </div>
        </div>
      )}

    </div>
  );
};
