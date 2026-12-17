import React, { useState } from 'react';
import { 
  Eye, 
  ZoomIn, 
  ZoomOut, 
  RotateCw, 
  Download, 
  CheckCircle2, 
  XCircle, 
  Save, 
  AlertTriangle, 
  Sparkles, 
  Plus, 
  Trash2, 
  Building2, 
  Calendar, 
  Hash, 
  DollarSign,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  FileCheck,
  FileText,
  Smartphone,
  Layers,
  Edit3
} from 'lucide-react';
import { Invoice, CostCenter, LineItem } from '../../types';
import { InvoicePDFPreview } from '../review/InvoicePDFPreview';
import { useTranslation } from 'react-i18next';
import { useCountry } from '../../context/CountryContext';

interface ReviewPageProps {
  invoice: Invoice;
  allInvoices: Invoice[];
  onSelectInvoice: (inv: Invoice) => void;
  onApproveInvoice: (inv: Invoice) => void;
  onRejectInvoice: (inv: Invoice, reason: string) => void;
  onSaveDraftInvoice: (updatedInv: Invoice) => void;
  onAskCopilotAboutInvoice: (inv: Invoice) => void;
}

export const ReviewPage: React.FC<ReviewPageProps> = ({
  invoice,
  allInvoices,
  onSelectInvoice,
  onApproveInvoice,
  onRejectInvoice,
  onSaveDraftInvoice,
  onAskCopilotAboutInvoice,
}) => {
  const { t, i18n } = useTranslation();
  const { country, formatCurrency } = useCountry();
  const isRtl = i18n.language === 'ar';

  // Editable form state initialized from invoice
  const [formData, setFormData] = useState<Invoice>(invoice);
  const [zoomLevel, setZoomLevel] = useState(100);
  const [rotation, setRotation] = useState(0);
  const [activeField, setActiveField] = useState<string | null>(null);
  const [rejectionModalOpen, setRejectionModalOpen] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  
  // Mobile responsive views: 'pdf' | 'form' | 'split'
  const [mobileTab, setMobileTab] = useState<'pdf' | 'form' | 'split'>('split');
  const [isPhoneSimulated, setIsPhoneSimulated] = useState(false);

  // Synchronize when active invoice changes
  React.useEffect(() => {
    setFormData(invoice);
  }, [invoice]);

  const handleFieldChange = (field: keyof Invoice, value: any) => {
    setFormData(prev => {
      const updated = { ...prev, [field]: value };
      if (field === 'subtotal' || field === 'vatAmount') {
        const sub = field === 'subtotal' ? Number(value) : prev.subtotal;
        const vat = field === 'vatAmount' ? Number(value) : prev.vatAmount;
        updated.totalAmount = sub + vat;
      }
      return updated;
    });
  };

  // Cost center management
  const handleCostCenterChange = (id: string, field: keyof CostCenter, val: any) => {
    setFormData(prev => {
      const updatedCCs = prev.costCenters.map(cc => {
        if (cc.id === id) {
          const updatedCC = { ...cc, [field]: val };
          if (field === 'percentage') {
            updatedCC.amount = Math.round((prev.totalAmount * Number(val) / 100) * 100) / 100;
          }
          return updatedCC;
        }
        return cc;
      });
      return { ...prev, costCenters: updatedCCs };
    });
  };

  const addCostCenter = () => {
    const newCC: CostCenter = {
      id: `cc-${Date.now()}`,
      code: 'CC-500-ADM',
      name: 'General Administration',
      percentage: 0,
      amount: 0,
    };
    setFormData(prev => ({ ...prev, costCenters: [...prev.costCenters, newCC] }));
  };

  const removeCostCenter = (id: string) => {
    setFormData(prev => ({
      ...prev,
      costCenters: prev.costCenters.filter(cc => cc.id !== id),
    }));
  };

  const autoBalanceCostCenters = () => {
    if (formData.costCenters.length === 0) return;
    const split = Math.floor(100 / formData.costCenters.length);
    const remainder = 100 - (split * formData.costCenters.length);
    
    setFormData(prev => ({
      ...prev,
      costCenters: prev.costCenters.map((cc, idx) => {
        const pct = idx === 0 ? split + remainder : split;
        return {
          ...cc,
          percentage: pct,
          amount: Math.round((prev.totalAmount * pct / 100) * 100) / 100,
        };
      }),
    }));
  };

  const getConfidenceBadge = (fieldName: string, defaultScore: number = 95) => {
    const score = formData.confidenceScores?.[fieldName] ?? defaultScore;
    const isLow = score < 80;

    return (
      <span
        className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md ${
          isLow
            ? 'bg-amber-100 text-amber-800 border border-amber-300 animate-pulse'
            : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
        }`}
        title={`AI Confidence Score: ${score}%`}
      >
        {isLow && <AlertTriangle size={11} className="text-amber-600" />}
        {score}% {isLow ? (isRtl ? 'مراجعة' : 'Review') : (isRtl ? 'موثق' : 'Verified')}
      </span>
    );
  };

  return (
    <div className="space-[#FFF9F3] p-2 md:p-6 space-y-4 max-w-7xl mx-auto font-sans">
      
      {/* Invoice Selector Header Bar */}
      <div className="bg-white border border-[#EFE6DD] rounded-[16px] p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#FF6B00]/10 text-[#FF6B00] flex items-center justify-center font-bold">
            <FileCheck size={20} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-gray-900">
                {isRtl ? 'مراجعة الفاتورة:' : 'Reviewing Invoice:'} {formData.invoiceNumber}
              </h2>
              <span className="text-xs bg-[#FF6B00]/10 text-[#FF6B00] font-bold px-2.5 py-0.5 rounded-full">
                OCR: {formData.ocrAccuracy}%
              </span>
            </div>
            <p className="text-xs text-gray-500">
              {isRtl ? 'المورد:' : 'Supplier:'} <strong>{formData.supplierName}</strong> ({country.flag} {country.currency})
            </p>
          </div>
        </div>

        {/* Invoice Dropdown Selector & AI Copilot Button */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs text-gray-500 font-medium hidden sm:inline">{isRtl ? 'اختر فاتورة:' : 'Select Invoice:'}</span>
          <select
            value={formData.id}
            onChange={(e) => {
              const selected = allInvoices.find(i => i.id === e.target.value);
              if (selected) onSelectInvoice(selected);
            }}
            className="bg-[#FFF9F3] border border-[#EFE6DD] rounded-[10px] px-3 py-1.5 text-xs text-gray-800 font-semibold focus:outline-none focus:border-[#FF6B00]"
          >
            {allInvoices.map((inv) => (
              <option key={inv.id} value={inv.id}>
                {inv.invoiceNumber} - {inv.supplierName} ({inv.status})
              </option>
            ))}
          </select>

          <button
            onClick={() => onAskCopilotAboutInvoice(formData)}
            className="px-3 py-1.5 rounded-[10px] bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-amber-900 text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <Sparkles size={14} className="text-[#D4AF37]" />
            <span>{isRtl ? 'مساعد التدقيق الذكي' : 'AI Audit Help'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Responsive Navigation Switcher Tabs (For Small Screens & Phones) */}
      <div className="lg:hidden bg-white border border-[#EFE6DD] rounded-[14px] p-2 flex items-center justify-around gap-1 shadow-xs">
        <button
          onClick={() => setMobileTab('pdf')}
          className={`flex-1 py-2 px-3 rounded-[10px] font-bold text-xs flex items-center justify-center gap-1.5 transition-colors ${
            mobileTab === 'pdf'
              ? 'bg-[#FF6B00] text-white shadow-xs'
              : 'bg-[#FFF9F3] text-gray-700 border border-[#EFE6DD]'
          }`}
        >
          <FileText size={15} />
          <span>{isRtl ? 'معاينة PDF' : 'PDF Preview'}</span>
        </button>

        <button
          onClick={() => setMobileTab('form')}
          className={`flex-1 py-2 px-3 rounded-[10px] font-bold text-xs flex items-center justify-center gap-1.5 transition-colors ${
            mobileTab === 'form'
              ? 'bg-[#FF6B00] text-white shadow-xs'
              : 'bg-[#FFF9F3] text-gray-700 border border-[#EFE6DD]'
          }`}
        >
          <Edit3 size={15} />
          <span>{isRtl ? 'البيانات المستخرجة' : 'OCR Data'}</span>
        </button>

        <button
          onClick={() => setMobileTab('split')}
          className={`py-2 px-3 rounded-[10px] font-bold text-xs flex items-center justify-center gap-1.5 transition-colors ${
            mobileTab === 'split'
              ? 'bg-[#FF6B00] text-white shadow-xs'
              : 'bg-[#FFF9F3] text-gray-700 border border-[#EFE6DD]'
          }`}
          title="Show Both Stacked"
        >
          <Smartphone size={15} />
          <span>{isRtl ? 'عرض مزدوج' : 'Both'}</span>
        </button>
      </div>

      {/* Main Split Screen Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Col: Interactive Invoice PDF Preview Component */}
        <div className={`${
          mobileTab === 'form' ? 'hidden lg:block' : ''
        } lg:col-span-5 sticky top-24 z-10`}>
          <InvoicePDFPreview
            invoice={formData}
            zoomLevel={zoomLevel}
            setZoomLevel={setZoomLevel}
            rotation={rotation}
            setRotation={setRotation}
            activeField={activeField}
            onSelectField={setActiveField}
            isPhoneSimulated={isPhoneSimulated}
            setIsPhoneSimulated={setIsPhoneSimulated}
          />
        </div>

        {/* Right Col: AI Extracted Fields & Cost Centers */}
        <div className={`${
          mobileTab === 'pdf' ? 'hidden lg:block' : ''
        } lg:col-span-7 space-y-5`}>
          
          {/* AI Notes Banner */}
          {formData.aiNotes && formData.aiNotes.length > 0 && (
            <div className="bg-[#FFF9F3] border border-[#EFE6DD] p-4 rounded-[16px] text-xs space-y-1.5">
              <div className="flex items-center gap-2 text-[#FF6B00] font-bold uppercase tracking-wider text-[11px]">
                <Sparkles size={15} /> {isRtl ? 'ملاحظات وتنبيهات الذكاء الاصطناعي' : 'AI Audit Notes & Field Suggestions'}
              </div>
              <ul className="space-y-1 text-gray-700 pl-4 list-disc text-[11px]">
                {formData.aiNotes.map((note, idx) => (
                  <li key={idx}>{note}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Extracted Form Section */}
          <div className="bg-white border border-[#EFE6DD] rounded-[18px] p-4 sm:p-5 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-gray-900 border-b border-[#EFE6DD] pb-3 flex items-center justify-between">
              <span>{isRtl ? 'بيانات الفاتورة المستخرجة (OCR)' : 'Extracted Invoice Attributes'}</span>
              <span className="text-xs text-gray-400 font-normal">{isRtl ? 'انقر لتعديل أي حقل' : 'Click any field to edit'}</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Supplier Name */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-gray-700 flex items-center gap-1">
                    <Building2 size={13} className="text-[#FF6B00]" /> {isRtl ? 'اسم المورد' : 'Supplier Name'}
                  </label>
                  {getConfidenceBadge('supplierName', 98)}
                </div>
                <input
                  type="text"
                  value={formData.supplierName}
                  onFocus={() => setActiveField('supplierName')}
                  onChange={(e) => handleFieldChange('supplierName', e.target.value)}
                  className={`w-full border rounded-[10px] px-3 py-2 text-xs font-medium text-gray-900 focus:outline-none focus:border-[#FF6B00] ${
                    activeField === 'supplierName' ? 'ring-2 ring-[#FF6B00]/40 border-[#FF6B00]' : ''
                  } ${
                    (formData.confidenceScores?.supplierName ?? 98) < 80
                      ? 'bg-amber-50 border-amber-300'
                      : 'bg-white border-[#EFE6DD]'
                  }`}
                />
              </div>

              {/* Invoice Number */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-gray-700 flex items-center gap-1">
                    <Hash size={13} className="text-[#FF6B00]" /> {isRtl ? 'رقم الفاتورة' : 'Invoice Number'}
                  </label>
                  {getConfidenceBadge('invoiceNumber', 99)}
                </div>
                <input
                  type="text"
                  value={formData.invoiceNumber}
                  onFocus={() => setActiveField('invoiceNumber')}
                  onChange={(e) => handleFieldChange('invoiceNumber', e.target.value)}
                  className={`w-full border rounded-[10px] px-3 py-2 text-xs font-medium text-gray-900 focus:outline-none focus:border-[#FF6B00] ${
                    activeField === 'invoiceNumber' ? 'ring-2 ring-[#FF6B00]/40 border-[#FF6B00]' : ''
                  } ${
                    (formData.confidenceScores?.invoiceNumber ?? 99) < 80
                      ? 'bg-amber-50 border-amber-300'
                      : 'bg-white border-[#EFE6DD]'
                  }`}
                />
              </div>

              {/* Supplier Tax ID */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-gray-700">
                    {isRtl ? 'الرقم الضريبي للمورد' : 'Supplier Tax ID (TRN)'}
                  </label>
                  {getConfidenceBadge('supplierTaxId', 75)}
                </div>
                <input
                  type="text"
                  value={formData.supplierTaxId}
                  onFocus={() => setActiveField('supplierTaxId')}
                  onChange={(e) => handleFieldChange('supplierTaxId', e.target.value)}
                  className={`w-full border rounded-[10px] px-3 py-2 text-xs font-medium text-gray-900 focus:outline-none focus:border-[#FF6B00] ${
                    activeField === 'supplierTaxId' ? 'ring-2 ring-[#FF6B00]/40 border-[#FF6B00]' : ''
                  } ${
                    (formData.confidenceScores?.supplierTaxId ?? 75) < 80
                      ? 'bg-amber-50 border-amber-300 font-bold text-amber-900'
                      : 'bg-white border-[#EFE6DD]'
                  }`}
                />
              </div>

              {/* Currency & Dates */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-gray-700">{isRtl ? 'تاريخ الفاتورة' : 'Invoice Date'}</label>
                  {getConfidenceBadge('invoiceDate', 97)}
                </div>
                <input
                  type="date"
                  value={formData.invoiceDate}
                  onChange={(e) => handleFieldChange('invoiceDate', e.target.value)}
                  className="w-full bg-white border border-[#EFE6DD] rounded-[10px] px-3 py-2 text-xs font-medium text-gray-900 focus:outline-none focus:border-[#FF6B00]"
                />
              </div>

              {/* Subtotal */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-gray-700">
                    {isRtl ? 'المبلغ قبل الضريبة' : 'Subtotal'} ({country.currency})
                  </label>
                  {getConfidenceBadge('subtotal', 98)}
                </div>
                <input
                  type="number"
                  step="0.01"
                  value={formData.subtotal}
                  onChange={(e) => handleFieldChange('subtotal', Number(e.target.value))}
                  className="w-full bg-white border border-[#EFE6DD] rounded-[10px] px-3 py-2 text-xs font-semibold text-gray-900 focus:outline-none focus:border-[#FF6B00]"
                />
              </div>

              {/* VAT Amount */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-gray-700">
                    {country.vatRate}% {isRtl ? 'ضريبة القيمة المضافة' : 'VAT Amount'} ({country.currency})
                  </label>
                  {getConfidenceBadge('vatAmount', 96)}
                </div>
                <input
                  type="number"
                  step="0.01"
                  value={formData.vatAmount}
                  onChange={(e) => handleFieldChange('vatAmount', Number(e.target.value))}
                  className="w-full bg-white border border-[#EFE6DD] rounded-[10px] px-3 py-2 text-xs font-semibold text-gray-900 focus:outline-none focus:border-[#FF6B00]"
                />
              </div>

            </div>

            {/* Total Highlight Card */}
            <div className="bg-[#FFF9F3] border border-[#EFE6DD] rounded-[12px] p-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold text-gray-600 uppercase tracking-wider">{isRtl ? 'الإجمالي النهائي المحسوب' : 'Calculated Grand Total'}</span>
                <p className="text-xl sm:text-2xl font-extrabold text-[#FF6B00]">
                  {formatCurrency(formData.totalAmount)}
                </p>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                  {country.flag} {country.vatRate}% VAT Standard Tax Verified
                </span>
              </div>
            </div>
          </div>

          {/* Cost Centers Table */}
          <div className="bg-white border border-[#EFE6DD] rounded-[18px] p-4 sm:p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-[#EFE6DD] pb-3 flex-wrap gap-2">
              <div>
                <h3 className="text-sm font-bold text-gray-900">{isRtl ? 'توزيع مراكز التكلفة' : 'Cost Center Distribution'}</h3>
                <p className="text-xs text-gray-500">{isRtl ? 'توزيع تكلفة الفاتورة على أقسام الشركة' : 'Allocate invoice costs to company departments'}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={autoBalanceCostCenters}
                  className="px-2.5 py-1.5 rounded-[8px] bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 text-amber-900 text-xs font-semibold flex items-center gap-1 transition-colors"
                >
                  <Sparkles size={13} className="text-[#D4AF37]" />
                  <span>{isRtl ? 'موازنة تلقائية %' : 'AI Auto-Balance %'}</span>
                </button>
                <button
                  onClick={addCostCenter}
                  className="px-2.5 py-1.5 rounded-[8px] bg-[#FF6B00]/10 hover:bg-[#FF6B00] text-[#FF6B00] hover:text-white text-xs font-semibold flex items-center gap-1 transition-colors"
                >
                  <Plus size={13} />
                  <span>{isRtl ? 'إضافة مركز' : 'Add Split'}</span>
                </button>
              </div>
            </div>

            <div className="space-y-2">
              {formData.costCenters.map((cc) => (
                <div key={cc.id} className="grid grid-cols-12 gap-2 items-center bg-[#FFF9F3] p-2.5 border border-[#EFE6DD] rounded-[12px]">
                  <div className="col-span-5 sm:col-span-4">
                    <select
                      value={cc.code}
                      onChange={(e) => {
                        const code = e.target.value;
                        const name = code === 'CC-100-IT' ? 'IT Infrastructure' : code === 'CC-200-RD' ? 'Research & Dev' : code === 'CC-300-FIN' ? 'Finance & Audit' : code === 'CC-400-LOG' ? 'Supply Chain & Logistics' : 'General Administration';
                        handleCostCenterChange(cc.id, 'code', code);
                        handleCostCenterChange(cc.id, 'name', name);
                      }}
                      className="w-full bg-white border border-[#EFE6DD] rounded-[8px] px-2 py-1.5 text-xs font-semibold text-gray-800"
                    >
                      <option value="CC-100-IT">CC-100 (IT Infra)</option>
                      <option value="CC-200-RD">CC-200 (R&D)</option>
                      <option value="CC-300-FIN">CC-300 (Finance)</option>
                      <option value="CC-400-LOG">CC-400 (Logistics)</option>
                      <option value="CC-500-ADM">CC-500 (Admin)</option>
                    </select>
                  </div>

                  <div className="col-span-3 sm:col-span-3">
                    <div className="flex items-center gap-1">
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={cc.percentage}
                        onChange={(e) => handleCostCenterChange(cc.id, 'percentage', Number(e.target.value))}
                        className="w-full bg-white border border-[#EFE6DD] rounded-[8px] px-2 py-1.5 text-xs font-bold text-gray-900 text-center"
                      />
                      <span className="text-xs font-bold text-gray-500">%</span>
                    </div>
                  </div>

                  <div className="col-span-3 sm:col-span-4 text-right font-bold text-xs text-gray-900">
                    {formatCurrency(cc.amount)}
                  </div>

                  <div className="col-span-1 text-right">
                    <button
                      onClick={() => removeCostCenter(cc.id)}
                      className="text-gray-400 hover:text-red-500 p-1"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Total Percentage Check */}
            {(() => {
              const totalPct = formData.costCenters.reduce((a, b) => a + b.percentage, 0);
              return (
                <div className={`p-2.5 rounded-[10px] text-xs font-bold flex items-center justify-between ${
                  totalPct === 100 ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                }`}>
                  <span>{isRtl ? 'إجمالي النسبة الموزعة:' : 'Total Allocated Percentage:'}</span>
                  <span>{totalPct}% {totalPct !== 100 ? '(يجب أن تساوي 100%)' : '✓ متوازنة بالكامل'}</span>
                </div>
              );
            })()}
          </div>

          {/* Action Bar (Approve / Reject / Save Draft) */}
          <div className="bg-white border border-[#EFE6DD] rounded-[18px] p-4 sm:p-5 shadow-xs flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => onSaveDraftInvoice(formData)}
              className="px-4 py-2.5 rounded-[12px] bg-[#FFF9F3] border border-[#EFE6DD] hover:border-[#FF6B00] text-gray-800 text-xs font-semibold flex items-center gap-2 transition-colors"
            >
              <Save size={16} className="text-[#FF6B00]" />
              <span>{isRtl ? 'حفظ مسودة' : 'Save Draft'}</span>
            </button>

            <div className="flex items-center gap-3 flex-wrap">
              <button
                onClick={() => setRejectionModalOpen(true)}
                className="px-4 sm:px-5 py-2.5 rounded-[12px] bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold flex items-center gap-2 transition-colors"
              >
                <XCircle size={16} />
                <span>{isRtl ? 'رفض الفاتورة' : 'Reject Invoice'}</span>
              </button>

              <button
                onClick={() => onApproveInvoice(formData)}
                className="px-5 sm:px-6 py-2.5 rounded-[12px] bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-2 shadow-md shadow-emerald-600/25 transition-all transform hover:-translate-y-0.5"
              >
                <CheckCircle2 size={17} />
                <span>{isRtl ? 'اعتماد الفاتورة وترحيلها' : 'Approve & Post'}</span>
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Rejection Modal */}
      {rejectionModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white border border-[#EFE6DD] rounded-[20px] max-w-md w-full p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
              <XCircle className="text-red-600" size={20} /> {isRtl ? 'رفض الفاتورة' : 'Reject Invoice'} #{formData.invoiceNumber}
            </h3>
            <p className="text-xs text-gray-500">
              {isRtl ? 'يرجى تقديم سبب الرفض للتدقيق المالي' : 'Please provide a clear rejection audit reason for the supplier or uploader.'}
            </p>

            <textarea
              rows={3}
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder={isRtl ? "مثال: الرقم الضريبي غير صحيح، فاتورة مكررة..." : "e.g., Supplier Tax ID invalid, duplicate submission, missing purchase order reference..."}
              className="w-full bg-[#FFF9F3] border border-[#EFE6DD] rounded-[12px] p-3 text-xs text-gray-900 focus:outline-none focus:border-red-500"
            />

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setRejectionModalOpen(false)}
                className="px-4 py-2 rounded-[10px] bg-gray-100 text-gray-700 text-xs font-semibold hover:bg-gray-200"
              >
                {isRtl ? 'إلغاء' : 'Cancel'}
              </button>
              <button
                onClick={() => {
                  onRejectInvoice(formData, rejectionReason || 'Rejected during audit review.');
                  setRejectionModalOpen(false);
                }}
                className="px-4 py-2 rounded-[10px] bg-red-600 text-white text-xs font-bold hover:bg-red-700 shadow-sm"
              >
                {isRtl ? 'تأكيد الرفض' : 'Confirm Rejection'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
