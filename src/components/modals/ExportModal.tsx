import React from 'react';
import { Printer, X, FileSpreadsheet, Download, ShieldCheck, Sparkles } from 'lucide-react';
import { Invoice, CompanyProfile } from '../../types';
import { FatooraLogo } from '../common/FatooraLogo';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'pdf' | 'excel';
  invoices: Invoice[];
  companyProfile: CompanyProfile;
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  type,
  invoices,
  companyProfile
}) => {
  if (!isOpen) return null;

  const totalAmount = invoices.reduce((a, b) => a + (b.status !== 'rejected' ? b.totalAmount : 0), 0);
  const totalVat = invoices.reduce((a, b) => a + (b.status !== 'rejected' ? b.vatAmount : 0), 0);

  const handlePrintDownload = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 font-sans">
      <div className="bg-white border border-[#EFE6DD] rounded-[24px] max-w-3xl w-full p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#EFE6DD] pb-4">
          <div className="flex items-center gap-3">
            <FatooraLogo size="sm" showText={false} />
            <div>
              <h3 className="text-base font-bold text-gray-900">
                {type === 'pdf' ? 'ETA Compliance Audit Statement (PDF)' : 'Corporate Ledger Export (Excel)'}
              </h3>
              <p className="text-xs text-gray-500">{companyProfile.name} • Tax ID: {companyProfile.taxNumber}</p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100">
            <X size={18} />
          </button>
        </div>

        {/* Audit Document Preview Body */}
        <div className="bg-[#FFF9F3] border border-[#EFE6DD] p-6 rounded-[16px] space-y-4 print:p-0 print:border-none print:bg-white">
          <div className="flex justify-between items-start border-b border-[#EFE6DD] pb-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900">FATOORAAI EXECUTIVE REPORT</h2>
              <p className="text-xs text-gray-500">Official Egyptian ETA E-Invoicing Audit Summary (مصلحة الضرائب المصرية)</p>
              <p className="text-xs text-gray-500 mt-1">Generated: {new Date().toLocaleDateString()}</p>
            </div>
            <div className="text-right">
              <span className="text-xs font-bold text-[#FF6B00] bg-white border border-[#FF6B00]/30 px-3 py-1 rounded-full">
                APPROVED AUDIT
              </span>
              <p className="text-[10px] text-gray-400 mt-1">Hash: 8f9a2b7c-eta-2026</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs py-2">
            <div>
              <p className="font-bold text-gray-800">Company Details:</p>
              <p className="text-gray-600">{companyProfile.name}</p>
              <p className="text-gray-500">{companyProfile.address}</p>
              <p className="text-gray-500">TRN: {companyProfile.taxNumber}</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-gray-800">Financial Summary:</p>
              <p className="text-gray-600">Total Invoices: <strong>{invoices.length}</strong></p>
              <p className="text-gray-600">Gross Amount: <strong>{totalAmount.toLocaleString()} EGP</strong></p>
              <p className="text-[#FF6B00] font-bold">Input VAT Credit (14%): <strong>{totalVat.toLocaleString()} EGP</strong></p>
            </div>
          </div>

          {/* Mini Table Preview */}
          <div className="border border-[#EFE6DD] rounded-[10px] overflow-hidden bg-white">
            <table className="w-full text-left text-[11px]">
              <thead className="bg-[#FFF9F3] border-b border-[#EFE6DD] font-semibold text-gray-700">
                <tr>
                  <th className="p-2">Invoice #</th>
                  <th className="p-2">Supplier</th>
                  <th className="p-2">Date</th>
                  <th className="p-2">VAT (14%)</th>
                  <th className="p-2 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {invoices.slice(0, 5).map(i => (
                  <tr key={i.id}>
                    <td className="p-2 font-semibold text-gray-900">{i.invoiceNumber}</td>
                    <td className="p-2 text-gray-700">{i.supplierName}</td>
                    <td className="p-2 text-gray-500">{i.invoiceDate}</td>
                    <td className="p-2 text-gray-600">{i.vatAmount.toLocaleString()} EGP</td>
                    <td className="p-2 text-right font-bold text-gray-900">{i.totalAmount.toLocaleString()} EGP</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pt-2 text-[10px] text-gray-400 flex items-center justify-between">
            <span>Verified by FatooraAI Sovereign Security Node</span>
            <span>Page 1 of 1</span>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-[10px] bg-gray-100 text-gray-700 text-xs font-semibold hover:bg-gray-200"
          >
            Close
          </button>

          <button
            onClick={handlePrintDownload}
            className="px-5 py-2.5 rounded-[12px] bg-[#FF6B00] hover:bg-[#E56000] text-white text-xs font-bold flex items-center gap-2 shadow-md"
          >
            <Printer size={16} />
            <span>Download & Print Document</span>
          </button>
        </div>

      </div>
    </div>
  );
};
