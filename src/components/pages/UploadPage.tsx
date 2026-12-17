import React, { useState, useRef } from 'react';
import { 
  UploadCloud, 
  FileText, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  Loader2, 
  ArrowRight,
  Eye,
  Trash2,
  Cpu,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { Invoice } from '../../types';

interface UploadPageProps {
  onInvoiceUploaded: (newInvoice: Invoice) => void;
  onNavigateToReview: (inv: Invoice) => void;
}

const MAX_MB = 15;

const readBase64 = (file: File) => new Promise<string>((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(String(reader.result).split(',')[1] || '');
  reader.onerror = () => reject(reader.error);
  reader.readAsDataURL(file);
});

export const UploadPage: React.FC<UploadPageProps> = ({
  onInvoiceUploaded,
  onNavigateToReview
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [uploadingFiles, setUploadingFiles] = useState<any[]>([]);
  const [isAiProcessing, setIsAiProcessing] = useState(false);
  const [processingStage, setProcessingStage] = useState<string>('');
  const [uploadError, setUploadError] = useState<string>('');
  const [processedInvoices, setProcessedInvoices] = useState<Invoice[]>([]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Preset sample invoices for 1-click test upload
  const samplePresets = [
    {
      title: 'Telecom Egypt (WE)',
      type: 'PDF Invoice',
      size: '1.4 MB',
      vendorPrompt: 'Telecom Egypt (WE) - Dedicated Enterprise Fiber Optic & Cloud Co-location',
      fileName: 'Telecom_Egypt_Fiber_Cloud_July2026.pdf',
    },
    {
      title: 'El Araby Group Furniture',
      type: 'Scanned Receipt JPG',
      size: '840 KB',
      vendorPrompt: 'El Araby Group Trading - Executive ergonomic chairs and desks',
      fileName: 'ElAraby_OfficeFurniture_Receipt_4821.jpg',
    },
    {
      title: 'Petrojet Industrial Fuel',
      type: 'Industrial Fuel PDF',
      size: '2.1 MB',
      vendorPrompt: 'Petrojet Petroleum Services Diesel Fleet Fuel Supply 45,000 Liters',
      fileName: 'Petrojet_IndustrialFuel_Q3.pdf',
    },
    {
      title: 'Deloitte Egypt Tax Retainer',
      type: 'Consulting PDF',
      size: '3.2 MB',
      vendorPrompt: 'Deloitte & Touche Egypt ETA E-Invoicing Advisory Services',
      fileName: 'Deloitte_TaxAudit_Retainer_Egypt.pdf',
    },
  ];

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const processUploadPipeline = async (fileObj: { name: string; size: string; vendorPrompt?: string; file?: File }) => {
    setUploadError('');
    if (fileObj.file && fileObj.file.size > MAX_MB * 1024 * 1024) {
      setUploadError(`The file is larger than ${MAX_MB} MB.`);
      return;
    }
    setIsAiProcessing(true);
    
    // Step 1: Scanning
    setProcessingStage('Scanning Image Document & OCR Text Extraction...');
    await new Promise(r => setTimeout(r, 700));

    // Step 2: Vendor matching
    setProcessingStage('Matching ETA Supplier Tax Register (مصلحة الضرائب المصرية)...');
    await new Promise(r => setTimeout(r, 700));

    // Step 3: Line items
    setProcessingStage('Extracting Subtotal, 14% Egyptian VAT & Line Items...');
    await new Promise(r => setTimeout(r, 700));

    // Step 4: Cost center & duplicate check
    setProcessingStage('AI Cost Center Auto-Allocation & Duplicate Verification...');
    await new Promise(r => setTimeout(r, 600));

    try {
      const isRealFile = Boolean(fileObj.file);
      const fileContent = fileObj.file ? await readBase64(fileObj.file) : undefined;
      const response = await fetch('/api/ai/ocr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fileName: fileObj.name,
          sampleVendorPrompt: fileObj.vendorPrompt,
          fileContent,
          mimeType: fileObj.file?.type,
        }),
      });

      const resData = await response.json();
      if (resData.success && resData.data) {
        const data = resData.data;
        const newInv: Invoice = {
          id: `INV-${Date.now().toString().slice(-6)}`,
          invoiceNumber: data.invoiceNumber || `INV-${Math.floor(100000 + Math.random()*900000)}`,
          supplierName: data.supplierName || (isRealFile ? 'Not found in the file' : 'Telecom Egypt (WE)'),
          supplierTaxId: data.supplierTaxId || (isRealFile ? '' : '200-192-847'),
          supplierAddress: data.supplierAddress || (isRealFile ? '' : 'Smart Village, Building B1, Giza, Egypt'),
          invoiceDate: data.invoiceDate || new Date().toISOString().split('T')[0],
          dueDate: data.dueDate || new Date(Date.now() + 30*86400000).toISOString().split('T')[0],
          currency: data.currency || 'EGP',
          subtotal: data.subtotal || (isRealFile ? 0 : 15000),
          vatAmount: data.vatAmount || (isRealFile ? 0 : 2100),
          totalAmount: data.totalAmount || (isRealFile ? 0 : 17100),
          status: 'pending',
          costCenters: data.costCenters || isRealFile && [] || [
            { id: 'cc-1', code: 'CC-100-IT', name: 'IT Infrastructure', percentage: 100, amount: data.totalAmount || 17100 }
          ],
          lineItems: data.lineItems || isRealFile && [] || [
            { id: 'li-1', description: 'Enterprise License & Support', quantity: 1, unitPrice: data.subtotal || 15000, amount: data.subtotal || 15000, vatRate: 14, vatAmount: data.vatAmount || 2100, costCenterCode: 'CC-100-IT' }
          ],
          fileUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&auto=format&fit=crop&q=80',
          fileName: fileObj.name,
          fileType: fileObj.file?.type || 'application/pdf',
          ocrAccuracy: data.ocrAccuracy || 0,
          isDuplicate: Boolean(data.isDuplicate),
          confidenceScores: data.confidenceScores || {},
          aiNotes: data.aiNotes || [],
          uploadedBy: 'Current User',
          createdAt: new Date().toISOString(),
        };

        onInvoiceUploaded(newInv);
        setProcessedInvoices(prev => [newInv, ...prev]);
      } else {
        setUploadError(resData.error || 'The invoice could not be read.');
      }
    } catch (err) {
      console.error("OCR process error:", err);
      setUploadError('The invoice could not be read. Check that the server is running.');
    } finally {
      setIsAiProcessing(false);
      setProcessingStage('');
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const f = e.dataTransfer.files[0];
      processUploadPipeline({ name: f.name, size: `${Math.round(f.size/1024)} KB`, file: f });
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const f = e.target.files[0];
      processUploadPipeline({ name: f.name, size: `${Math.round(f.size/1024)} KB`, file: f });
    }
  };

  return (
    <div className="space-[#FFF9F3] p-4 md:p-6 space-y-6 max-w-6xl mx-auto font-sans">
      
      {uploadError && (
        <div role="alert" className="bg-red-50 border border-red-200 text-red-700 rounded-[16px] p-4 text-sm flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" /> {uploadError}
        </div>
      )}

      {/* Header Banner */}
      <div className="bg-white border border-[#EFE6DD] rounded-[16px] p-6 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#FF6B00]/10 text-[#FF6B00] text-xs font-bold uppercase tracking-wider">
              AI OCR Processing Pipeline
            </span>
            <span className="text-xs text-gray-400">PDF • PNG • JPG • JPEG</span>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mt-1">
            Upload & Autonomous Data Extraction
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Drop invoices to extract line items, calculate VAT rates, and allocate cost centers automatically.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-xs text-gray-600 bg-[#FFF9F3] border border-[#EFE6DD] px-3 py-1.5 rounded-[10px]">
            <ShieldCheck size={16} className="text-emerald-500" />
            <span>ETA E-Invoicing Compliant (منظومة الفاتورة الإلكترونية)</span>
          </div>
        </div>
      </div>

      {/* 1-Click Sample Presets Bar */}
      <div className="bg-white border border-[#EFE6DD] rounded-[16px] p-5 shadow-xs">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Zap size={16} className="text-[#FF6B00]" />
            <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
              Test Drive Presets (1-Click Instant AI OCR Upload)
            </h3>
          </div>
          <span className="text-[11px] text-gray-400 font-medium">Click any sample invoice to process</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {samplePresets.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => processUploadPipeline({ name: preset.fileName, size: preset.size, vendorPrompt: preset.vendorPrompt })}
              disabled={isAiProcessing}
              className="p-3 bg-[#FFF9F3] hover:bg-white border border-[#EFE6DD] hover:border-[#FF6B00] rounded-[12px] text-left transition-all hover:shadow-md group"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-[#FF6B00] bg-white border border-[#FF6B00]/20 px-2 py-0.5 rounded-full">
                  {preset.type}
                </span>
                <span className="text-[10px] text-gray-400">{preset.size}</span>
              </div>
              <h4 className="text-xs font-bold text-gray-900 mt-2 group-hover:text-[#FF6B00] transition-colors">
                {preset.title}
              </h4>
              <p className="text-[10px] text-gray-500 line-clamp-1 mt-0.5">
                {preset.fileName}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Main Drag & Drop Zone */}
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`bg-white border-2 border-dashed rounded-[20px] p-8 text-center cursor-pointer transition-all ${
          dragActive
            ? 'border-[#FF6B00] bg-[#FF6B00]/5 scale-[1.01]'
            : 'border-[#EFE6DD] hover:border-[#FF6B00]/60 hover:bg-[#FFF9F3]/40'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".pdf,.png,.jpg,.jpeg"
          onChange={handleFileSelect}
          className="hidden"
        />

        <div className="max-w-md mx-auto flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-[#FF6B00]/10 text-[#FF6B00] flex items-center justify-center shadow-inner mb-4">
            <UploadCloud size={32} />
          </div>

          <h3 className="text-base font-bold text-gray-900">
            Drag & Drop Corporate Invoices Here
          </h3>
          <p className="text-xs text-gray-500 mt-1">
            or <span className="text-[#FF6B00] font-semibold underline">browse files</span> from your desktop
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[10px] font-semibold text-gray-500">
            <span className="bg-[#FFF9F3] border border-[#EFE6DD] px-2.5 py-1 rounded-full">PDF Documents</span>
            <span className="bg-[#FFF9F3] border border-[#EFE6DD] px-2.5 py-1 rounded-full">Scanned PNG/JPG</span>
            <span className="bg-[#FFF9F3] border border-[#EFE6DD] px-2.5 py-1 rounded-full">Max 25 MB per file</span>
          </div>
        </div>
      </div>

      {/* AI Processing Overlay / Progress Banner */}
      {isAiProcessing && (
        <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 border border-[#D4AF37] text-white rounded-[16px] p-6 shadow-xl space-y-4 animate-fade-in">
          <div className="flex items-center gap-3">
            <Loader2 size={24} className="text-[#FF6B00] animate-spin" />
            <div>
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                FatooraAI Vision Engine Processing...
                <span className="text-[10px] bg-[#FF6B00]/20 text-[#FF6B00] font-bold px-2 py-0.5 rounded-full border border-[#FF6B00]/40">
                  GEMINI 3.6 OCR
                </span>
              </h4>
              <p className="text-xs text-gray-300 mt-0.5">{processingStage}</p>
            </div>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-gray-700 h-2 rounded-full overflow-hidden">
            <div className="bg-gradient-to-r from-[#FF6B00] to-[#D4AF37] h-full rounded-full animate-pulse w-3/4 transition-all duration-500" />
          </div>
        </div>
      )}

      {/* Processed Invoices Queue */}
      {processedInvoices.length > 0 && (
        <div className="bg-white border border-[#EFE6DD] rounded-[16px] p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-[#EFE6DD] pb-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={18} className="text-emerald-500" />
              <h3 className="text-sm font-bold text-gray-900">
                Recently Processed Invoices ({processedInvoices.length})
              </h3>
            </div>
            <span className="text-xs text-gray-500 font-medium">Ready for Cost Center Review</span>
          </div>

          <div className="space-y-3">
            {processedInvoices.map((inv) => (
              <div key={inv.id} className="p-4 bg-[#FFF9F3] border border-[#EFE6DD] rounded-[14px] flex flex-wrap items-center justify-between gap-3 hover:border-[#FF6B00] transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#EFE6DD] flex items-center justify-center text-[#FF6B00] font-bold shadow-xs">
                    <FileText size={20} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-gray-900">{inv.supplierName}</span>
                      <span className="text-[10px] bg-[#FF6B00]/10 text-[#FF6B00] font-bold px-2 py-0.5 rounded-full">
                        {inv.invoiceNumber}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                      Uploaded by {inv.uploadedBy} • OCR Accuracy: <strong className="text-emerald-600">{inv.ocrAccuracy}%</strong>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-xs font-bold text-gray-900">
                      {inv.currency} {inv.totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </p>
                    <p className="text-[10px] text-gray-400">VAT: {inv.vatAmount.toLocaleString()} EGP</p>
                  </div>

                  <button
                    onClick={() => onNavigateToReview(inv)}
                    className="px-4 py-2 rounded-[10px] bg-[#FF6B00] hover:bg-[#E56000] text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-all"
                  >
                    <span>Proceed to Review</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
