import React, { useState } from 'react';
import { 
  FileText, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  TrendingUp, 
  DollarSign, 
  Upload, 
  FileDown, 
  Sparkles, 
  ArrowUpRight, 
  ArrowDownRight,
  ShieldCheck,
  AlertTriangle,
  RefreshCw,
  Eye,
  ChevronRight,
  Filter
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar 
} from 'recharts';
import { Invoice, AIInsight, DashboardStats } from '../../types';
import { useTranslation } from 'react-i18next';
import { useCountry } from '../../context/CountryContext';

interface DashboardPageProps {
  invoices: Invoice[];
  aiInsights: AIInsight[];
  onNavigate: (tab: string) => void;
  onSelectInvoiceForReview: (inv: Invoice) => void;
  onRefreshInsights: () => void;
  isLoadingInsights: boolean;
  onExportExcel: () => void;
  onExportPDF: () => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  invoices,
  aiInsights,
  onNavigate,
  onSelectInvoiceForReview,
  onRefreshInsights,
  isLoadingInsights,
  onExportExcel,
  onExportPDF,
}) => {
  const { t, i18n } = useTranslation();
  const { country, formatCurrency } = useCountry();
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Compute stats
  const totalInvoices = invoices.length;
  const pendingInvoices = invoices.filter(i => i.status === 'pending');
  const approvedInvoices = invoices.filter(i => i.status === 'approved');
  const rejectedInvoices = invoices.filter(i => i.status === 'rejected');
  
  const totalExpenses = invoices.reduce((acc, i) => acc + (i.status !== 'rejected' ? i.totalAmount : 0), 0);
  const monthlySpending = invoices
    .filter(i => i.invoiceDate.startsWith('2026-07'))
    .reduce((acc, i) => acc + (i.status !== 'rejected' ? i.totalAmount : 0), 0);

  const avgOcrAccuracy = Math.round(invoices.reduce((acc, i) => acc + i.ocrAccuracy, 0) / (invoices.length || 1) * 10) / 10;
  const duplicatesCount = invoices.filter(i => i.isDuplicate).length;

  // Chart Data
  const monthlyExpenseData = [
    { month: 'Feb', amount: 310000 },
    { month: 'Mar', amount: 395000 },
    { month: 'Apr', amount: 340000 },
    { month: 'May', amount: 480000 },
    { month: 'Jun', amount: 512000 },
    { month: 'Jul', amount: monthlySpending },
  ];

  const statusPieData = [
    { name: t('dashboard.approvedInvoices'), value: approvedInvoices.length, color: '#22C55E' },
    { name: t('dashboard.pendingReview'), value: pendingInvoices.length, color: '#FF6B00' },
    { name: t('dashboard.rejectedInvoices'), value: rejectedInvoices.length, color: '#EF4444' },
  ];

  const filteredInvoices = invoices.filter(inv => {
    if (statusFilter === 'all') return true;
    return inv.status === statusFilter;
  });

  return (
    <div className="space-[#FFF9F3] p-2 md:p-6 space-y-6 max-w-7xl mx-auto font-sans">
      
      {/* 1. Quick Actions Bar */}
      <div className="bg-white border border-[#EFE6DD] rounded-[16px] p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#FF6B00]/10 text-[#FF6B00] flex items-center justify-center font-bold">
            ⚡
          </div>
          <div>
            <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">{t('dashboard.quickActions')}</h3>
            <p className="text-[11px] text-gray-500">Accelerate invoice audits & report generation ({country.flag} {country.nameEn})</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => onNavigate('upload')}
            className="px-3.5 py-2 rounded-[10px] bg-[#FF6B00] hover:bg-[#E56000] text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <Upload size={15} />
            <span>{t('dashboard.uploadInvoice')}</span>
          </button>

          <button
            onClick={() => onNavigate('reports')}
            className="px-3.5 py-2 rounded-[10px] bg-[#FFF9F3] border border-[#EFE6DD] hover:border-[#FF6B00] text-gray-800 text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <TrendingUp size={15} className="text-[#D4AF37]" />
            <span>{t('dashboard.generateReport')}</span>
          </button>

          <button
            onClick={onExportExcel}
            className="px-3 py-2 rounded-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <FileDown size={15} />
            <span>{t('dashboard.exportExcel')}</span>
          </button>

          <button
            onClick={onExportPDF}
            className="px-3 py-2 rounded-[10px] bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <FileDown size={15} />
            <span>{t('dashboard.exportPDF')}</span>
          </button>
        </div>
      </div>

      {/* 2. Key Statistics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Expenses */}
        <div className="bg-white border border-[#EFE6DD] rounded-[14px] p-4 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-gray-500 text-xs font-medium">
            <span>{t('dashboard.totalExpenses')}</span>
            <div className="p-2 rounded-lg bg-[#FF6B00]/10 text-[#FF6B00]">
              <DollarSign size={18} />
            </div>
          </div>
          <div className="mt-2">
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 tracking-tight">
              {formatCurrency(totalExpenses)}
            </h3>
            <div className="mt-2 flex items-center gap-1.5 text-[11px] text-emerald-600 font-semibold">
              <ArrowUpRight size={14} />
              <span>+8.4% vs last month</span>
            </div>
          </div>
        </div>

        {/* Pending Invoices */}
        <div className="bg-white border border-[#EFE6DD] rounded-[14px] p-4 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-gray-500 text-xs font-medium">
            <span>{t('dashboard.pendingReview')}</span>
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-600">
              <Clock size={18} />
            </div>
          </div>
          <div className="mt-2">
            <h3 className="text-2xl font-bold text-amber-600 tracking-tight">
              {pendingInvoices.length} {t('common.invoices')}
            </h3>
            <div className="mt-2 text-[11px] text-gray-500 font-medium">
              Value: {formatCurrency(pendingInvoices.reduce((a, b) => a + b.totalAmount, 0))}
            </div>
          </div>
        </div>

        {/* Approved Invoices */}
        <div className="bg-white border border-[#EFE6DD] rounded-[14px] p-4 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-gray-500 text-xs font-medium">
            <span>{t('dashboard.approvedInvoices')}</span>
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600">
              <CheckCircle2 size={18} />
            </div>
          </div>
          <div className="mt-2">
            <h3 className="text-2xl font-bold text-emerald-600 tracking-tight">
              {approvedInvoices.length} {t('common.invoices')}
            </h3>
            <div className="mt-2 text-[11px] text-gray-500 font-medium">
              Value: {formatCurrency(approvedInvoices.reduce((a, b) => a + b.totalAmount, 0))}
            </div>
          </div>
        </div>

        {/* Rejected Invoices */}
        <div className="bg-white border border-[#EFE6DD] rounded-[14px] p-4 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between text-gray-500 text-xs font-medium">
            <span>{t('dashboard.rejectedInvoices')}</span>
            <div className="p-2 rounded-lg bg-red-500/10 text-red-600">
              <XCircle size={18} />
            </div>
          </div>
          <div className="mt-2">
            <h3 className="text-2xl font-bold text-red-600 tracking-tight">
              {rejectedInvoices.length} {t('common.invoices')}
            </h3>
            <div className="mt-2 text-[11px] text-red-500 font-medium flex items-center gap-1">
              <AlertTriangle size={12} />
              <span>{duplicatesCount} duplicate flagged</span>
            </div>
          </div>
        </div>

      </div>

      {/* 3. AI Insights Card */}
      <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 border border-[#D4AF37]/30 text-white rounded-[16px] p-5 shadow-lg relative overflow-hidden">
        <div className="flex items-center justify-between pb-3 border-b border-gray-700">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FF6B00] to-[#D4AF37] flex items-center justify-center text-white shadow-sm">
              <Sparkles size={18} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white tracking-tight flex items-center gap-2">
                {t('dashboard.aiInsightsTitle')}
                <span className="text-[10px] bg-[#D4AF37]/20 text-[#D4AF37] font-semibold px-2 py-0.5 rounded-full border border-[#D4AF37]/40">
                  {country.flag} {country.currency} Tax Compliant
                </span>
              </h3>
              <p className="text-[11px] text-gray-300">Automated audit metrics & predictive risk alerts for {i18n.language === 'ar' ? country.nameAr : country.nameEn}</p>
            </div>
          </div>

          <button
            onClick={onRefreshInsights}
            disabled={isLoadingInsights}
            className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs text-white font-medium flex items-center gap-1.5 transition-colors"
          >
            <RefreshCw size={14} className={isLoadingInsights ? "animate-spin text-[#FF6B00]" : ""} />
            <span>{isLoadingInsights ? "Analyzing..." : "Refresh Insights"}</span>
          </button>
        </div>

        {/* AI Key Metrics Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-4">
          <div className="bg-white/5 border border-white/10 p-3 rounded-[12px]">
            <span className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">OCR Accuracy</span>
            <p className="text-xl font-bold text-emerald-400 mt-1">{avgOcrAccuracy}%</p>
            <span className="text-[10px] text-gray-400">Target: &gt;98%</span>
          </div>

          <div className="bg-white/5 border border-white/10 p-3 rounded-[12px]">
            <span className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Duplicates Detected</span>
            <p className="text-xl font-bold text-[#FF6B00] mt-1">{duplicatesCount} Flagged</p>
            <span className="text-[10px] text-gray-400">Saved {formatCurrency(16188)}</span>
          </div>

          <div className="bg-white/5 border border-white/10 p-3 rounded-[12px]">
            <span className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Budget Usage</span>
            <p className="text-xl font-bold text-[#D4AF37] mt-1">74.2%</p>
            <span className="text-[10px] text-gray-400">{formatCurrency(546000)} / {formatCurrency(730000)}</span>
          </div>

          <div className="bg-white/5 border border-white/10 p-3 rounded-[12px]">
            <span className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Reclaimable {country.vatRate}% VAT</span>
            <p className="text-xl font-bold text-blue-400 mt-1">{formatCurrency(67732)}</p>
            <span className="text-[10px] text-gray-400">Ready for {i18n.language === 'ar' ? country.taxAuthorityAr : country.taxAuthorityEn}</span>
          </div>
        </div>

        {/* Insights Stream */}
        <div className="space-y-2 mt-2">
          {aiInsights.map((ins) => (
            <div key={ins.id} className="p-3 rounded-[10px] bg-white/5 border border-white/10 flex items-start justify-between gap-3 text-xs">
              <div className="flex items-start gap-2.5">
                {ins.severity === 'high' && <AlertTriangle size={16} className="text-red-400 shrink-0 mt-0.5" />}
                {ins.severity === 'medium' && <AlertTriangle size={16} className="text-amber-400 shrink-0 mt-0.5" />}
                {ins.type === 'tax' && <ShieldCheck size={16} className="text-blue-400 shrink-0 mt-0.5" />}
                {ins.type === 'forecast' && <TrendingUp size={16} className="text-emerald-400 shrink-0 mt-0.5" />}
                <div>
                  <span className="font-semibold text-white">{ins.title}: </span>
                  <span className="text-gray-300">{ins.message}</span>
                </div>
              </div>
              {ins.actionText && (
                <button 
                  onClick={() => onNavigate('reports')}
                  className="text-[11px] font-semibold text-[#D4AF37] hover:underline whitespace-nowrap shrink-0"
                >
                  {ins.actionText} →
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 4. Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Monthly Expense Trend */}
        <div className="lg:col-span-8 bg-white border border-[#EFE6DD] rounded-[16px] p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-gray-900">Monthly Expense Trend ({country.currency})</h3>
              <p className="text-xs text-gray-500">Corporate expenditure over the last 6 months</p>
            </div>
            <span className="text-xs font-semibold text-[#FF6B00] bg-[#FF6B00]/10 px-2.5 py-1 rounded-full">
              H2 2026
            </span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyExpenseData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EFE6DD" />
                <XAxis dataKey="month" stroke="#6B7280" fontSize={11} />
                <YAxis stroke="#6B7280" fontSize={11} tickFormatter={(v) => `${v/1000}k`} />
                <Tooltip 
                  formatter={(value: any) => [formatCurrency(Number(value)), 'Expense']} 
                  contentStyle={{ backgroundColor: '#1F2937', color: '#fff', borderRadius: '10px', fontSize: '12px' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="amount" 
                  stroke="#FF6B00" 
                  strokeWidth={3} 
                  dot={{ r: 5, fill: '#FF6B00' }}
                  activeDot={{ r: 7, fill: '#D4AF37' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Invoice Status Distribution & Top Suppliers */}
        <div className="lg:col-span-4 bg-white border border-[#EFE6DD] rounded-[16px] p-5 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-gray-900">Invoice Status Breakdown</h3>
            <p className="text-xs text-gray-500">Distribution by review state</p>
            
            <div className="h-44 w-full my-2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusPieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={70}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {statusPieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: '8px', fontSize: '11px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-1.5 border-t border-gray-100 pt-3">
            {statusPieData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-gray-700 font-medium">{item.name}</span>
                </div>
                <span className="font-bold text-gray-900">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* 5. Recent Invoices Table */}
      <div className="bg-white border border-[#EFE6DD] rounded-[16px] shadow-xs overflow-hidden">
        <div className="p-5 border-b border-[#EFE6DD] flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-gray-900">{t('dashboard.recentInvoices')}</h3>
            <p className="text-xs text-gray-500">Real-time extracted invoices and audit statuses</p>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex bg-[#FFF9F3] border border-[#EFE6DD] rounded-[10px] p-0.5 text-xs font-semibold">
              {['all', 'pending', 'approved', 'rejected'].map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1 rounded-[8px] capitalize transition-all ${
                    statusFilter === st
                      ? 'bg-[#FF6B00] text-white shadow-xs'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            <button
              onClick={() => onNavigate('review')}
              className="text-xs font-bold text-[#FF6B00] hover:underline flex items-center gap-1 ml-2"
            >
              <span>View All</span>
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FFF9F3] text-gray-600 border-b border-[#EFE6DD] font-semibold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-3 px-4">{t('common.invoiceNumber')}</th>
                <th className="py-3 px-4">{t('common.supplier')}</th>
                <th className="py-3 px-4">Branch</th>
                <th className="py-3 px-4">{t('common.date')}</th>
                <th className="py-3 px-4">{t('common.amount')}</th>
                <th className="py-3 px-4">OCR Confidence</th>
                <th className="py-3 px-4">{t('common.status')}</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE6DD]/60">
              {filteredInvoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-[#FFF9F3]/60 transition-colors">
                  <td className="py-3 px-4 font-semibold text-gray-900">
                    {inv.invoiceNumber}
                    {inv.isDuplicate && (
                      <span className="ml-1.5 px-1.5 py-0.5 text-[9px] bg-red-100 text-red-700 font-bold rounded">
                        DUPLICATE
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-gray-700 font-medium">{inv.supplierName}</td>
                  <td className="py-3 px-4 text-gray-500">{inv.branch || 'Main HQ'}</td>
                  <td className="py-3 px-4 text-gray-500">{inv.invoiceDate}</td>
                  <td className="py-3 px-4 font-bold text-gray-900">
                    {formatCurrency(inv.totalAmount)}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`font-semibold px-2 py-0.5 rounded-full text-[10px] ${
                        inv.ocrAccuracy < 80
                          ? 'bg-amber-100 text-amber-800 font-bold'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {inv.ocrAccuracy}% {inv.ocrAccuracy < 80 ? '⚠️ Review' : ''}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    {inv.status === 'approved' && (
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700">
                        {t('dashboard.approvedInvoices')}
                      </span>
                    )}
                    {inv.status === 'pending' && (
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-100 text-amber-700">
                        Pending Audit
                      </span>
                    )}
                    {inv.status === 'rejected' && (
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-red-100 text-red-700">
                        {t('dashboard.rejectedInvoices')}
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => onSelectInvoiceForReview(inv)}
                      className="px-3 py-1 rounded-[8px] bg-[#FF6B00]/10 hover:bg-[#FF6B00] text-[#FF6B00] hover:text-white text-xs font-semibold transition-colors inline-flex items-center gap-1"
                    >
                      <Eye size={13} />
                      <span>Review</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

