import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  FileDown, 
  Filter, 
  Calendar, 
  Building2, 
  DollarSign, 
  PieChart as PieIcon, 
  ShieldCheck, 
  FileSpreadsheet, 
  FileText,
  Printer
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { Invoice } from '../../types';

interface ReportsPageProps {
  invoices: Invoice[];
  onExportExcel: () => void;
  onExportPDF: () => void;
  onExportCSV: () => void;
}

export const ReportsPage: React.FC<ReportsPageProps> = ({
  invoices,
  onExportExcel,
  onExportPDF,
  onExportCSV
}) => {
  const [selectedBranch, setSelectedBranch] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedCostCenter, setSelectedCostCenter] = useState<string>('all');

  const filteredInvoices = invoices.filter(inv => {
    if (selectedBranch !== 'all' && inv.branch !== selectedBranch) return false;
    if (selectedStatus !== 'all' && inv.status !== selectedStatus) return false;
    if (selectedCostCenter !== 'all') {
      const hasCC = inv.costCenters.some(cc => cc.code === selectedCostCenter);
      if (!hasCC) return false;
    }
    return true;
  });

  const totalExpense = filteredInvoices.reduce((a, b) => a + (b.status !== 'rejected' ? b.totalAmount : 0), 0);
  const totalVat = filteredInvoices.reduce((a, b) => a + (b.status !== 'rejected' ? b.vatAmount : 0), 0);
  const totalSubtotal = filteredInvoices.reduce((a, b) => a + (b.status !== 'rejected' ? b.subtotal : 0), 0);

  // Departmental Cost Center Breakdown data
  const costCenterBreakdownData = [
    { name: 'IT Infra', amount: 135112, color: '#FF6B00' },
    { name: 'Finance & Audit', amount: 138000, color: '#D4AF37' },
    { name: 'Logistics', amount: 237015, color: '#3B82F6' },
    { name: 'R&D', amount: 14662, color: '#22C55E' },
    { name: 'Admin', amount: 65780, color: '#A855F7' },
  ];

  // Supplier Pie chart data
  const vendorPieData = [
    { name: 'Petrojet', value: 245100, color: '#FF6B00' },
    { name: 'Deloitte Egypt', value: 136800, color: '#D4AF37' },
    { name: 'Microsoft Egypt', value: 66120, color: '#3B82F6' },
    { name: 'Telecom Egypt', value: 48450, color: '#22C55E' },
    { name: 'Others', value: 55000, color: '#64748B' },
  ];

  return (
    <div className="space-[#FFF9F3] p-4 md:p-6 space-y-6 max-w-7xl mx-auto font-sans">
      
      {/* Header Bar */}
      <div className="bg-white border border-[#EFE6DD] rounded-[16px] p-6 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#D4AF37]/20 text-amber-800 text-xs font-bold uppercase tracking-wider">
              ETA Tax & ERP Analytics (مصلحة الضرائب المصرية)
            </span>
            <span className="text-xs text-gray-400">Quarterly Financial Reports</span>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mt-1">
            Corporate Expense & 14% VAT Reporting
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Audit-ready financial statements, cost center breakdowns, and tax export manifests.
          </p>
        </div>

        {/* Export Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={onExportExcel}
            className="px-3.5 py-2 rounded-[10px] bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-all"
          >
            <FileSpreadsheet size={15} />
            <span>Export Excel (.xlsx)</span>
          </button>

          <button
            onClick={onExportPDF}
            className="px-3.5 py-2 rounded-[10px] bg-[#FF6B00] hover:bg-[#E56000] text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-all"
          >
            <Printer size={15} />
            <span>Generate PDF Audit</span>
          </button>

          <button
            onClick={onExportCSV}
            className="px-3.5 py-2 rounded-[10px] bg-[#FFF9F3] border border-[#EFE6DD] hover:border-[#FF6B00] text-gray-800 text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <FileText size={15} className="text-[#D4AF37]" />
            <span>CSV Export</span>
          </button>
        </div>
      </div>

      {/* Multi-Criteria Filter Bar */}
      <div className="bg-white border border-[#EFE6DD] rounded-[16px] p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-bold text-gray-700 uppercase tracking-wider">
          <Filter size={15} className="text-[#FF6B00]" /> Filter Analytics:
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          
          {/* Branch Filter */}
          <div>
            <select
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
              className="bg-[#FFF9F3] border border-[#EFE6DD] rounded-[10px] px-3 py-1.5 text-xs text-gray-800 font-semibold focus:outline-none focus:border-[#FF6B00]"
            >
              <option value="all">All Company Branches</option>
              <option value="Cairo HQ">Cairo HQ</option>
              <option value="Alexandria Branch">Alexandria Branch</option>
              <option value="6th of October Logistics Hub">6th of October Logistics Hub</option>
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="bg-[#FFF9F3] border border-[#EFE6DD] rounded-[10px] px-3 py-1.5 text-xs text-gray-800 font-semibold focus:outline-none focus:border-[#FF6B00]"
            >
              <option value="all">All Invoice Statuses</option>
              <option value="approved">Approved Only</option>
              <option value="pending">Pending Audit</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          {/* Cost Center Filter */}
          <div>
            <select
              value={selectedCostCenter}
              onChange={(e) => setSelectedCostCenter(e.target.value)}
              className="bg-[#FFF9F3] border border-[#EFE6DD] rounded-[10px] px-3 py-1.5 text-xs text-gray-800 font-semibold focus:outline-none focus:border-[#FF6B00]"
            >
              <option value="all">All Cost Centers</option>
              <option value="CC-100-IT">CC-100-IT (IT Infra)</option>
              <option value="CC-200-RD">CC-200-RD (R&D)</option>
              <option value="CC-300-FIN">CC-300-FIN (Finance)</option>
              <option value="CC-400-LOG">CC-400-LOG (Logistics)</option>
              <option value="CC-500-ADM">CC-500-ADM (Admin)</option>
            </select>
          </div>

        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white border border-[#EFE6DD] rounded-[14px] p-4 shadow-xs">
          <span className="text-xs text-gray-500 font-medium">Filtered Net Expenses</span>
          <h3 className="text-2xl font-bold text-gray-900 mt-1">
            {totalSubtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })} EGP
          </h3>
          <p className="text-[11px] text-gray-400 mt-1">Excludes VAT taxes</p>
        </div>

        <div className="bg-white border border-[#EFE6DD] rounded-[14px] p-4 shadow-xs">
          <span className="text-xs text-gray-500 font-medium">Claimable Input VAT (14%)</span>
          <h3 className="text-2xl font-bold text-blue-600 mt-1">
            {totalVat.toLocaleString('en-US', { minimumFractionDigits: 2 })} EGP
          </h3>
          <p className="text-[11px] text-blue-500 font-semibold mt-1">Ready for ETA Tax Return</p>
        </div>

        <div className="bg-white border border-[#EFE6DD] rounded-[14px] p-4 shadow-xs">
          <span className="text-xs text-gray-500 font-medium">Total Gross Expenditure</span>
          <h3 className="text-2xl font-bold text-[#FF6B00] mt-1">
            {totalExpense.toLocaleString('en-US', { minimumFractionDigits: 2 })} EGP
          </h3>
          <p className="text-[11px] text-gray-400 mt-1">{filteredInvoices.length} invoices matching</p>
        </div>

        <div className="bg-white border border-[#EFE6DD] rounded-[14px] p-4 shadow-xs">
          <span className="text-xs text-gray-500 font-medium">Audit Compliance Rate</span>
          <h3 className="text-2xl font-bold text-emerald-600 mt-1">98.4%</h3>
          <p className="text-[11px] text-emerald-600 font-semibold mt-1">Zero ETA Tax Penalties</p>
        </div>

      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Expenses by Cost Center Bar Chart */}
        <div className="lg:col-span-7 bg-white border border-[#EFE6DD] rounded-[16px] p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-gray-900">Expenses by Cost Center (EGP)</h3>
              <p className="text-xs text-gray-500 font-medium">Allocated budget expenditure per department</p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={costCenterBreakdownData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EFE6DD" />
                <XAxis dataKey="name" stroke="#6B7280" fontSize={11} />
                <YAxis stroke="#6B7280" fontSize={11} tickFormatter={(v) => `${v/1000}k`} />
                <Tooltip 
                  formatter={(value: any) => [`${Number(value).toLocaleString()} EGP`, 'Allocated Amount']}
                  contentStyle={{ backgroundColor: '#1F2937', color: '#fff', borderRadius: '10px', fontSize: '12px' }}
                />
                <Bar dataKey="amount" fill="#FF6B00" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Supplier Spending Distribution Pie */}
        <div className="lg:col-span-5 bg-white border border-[#EFE6DD] rounded-[16px] p-5 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-gray-900">Top Vendor Concentration</h3>
            <p className="text-xs text-gray-500">Expenditure share across top 5 suppliers</p>

            <div className="h-48 w-full my-2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={vendorPieData}
                    cx="50%"
                    cy="50%"
                    outerRadius={75}
                    dataKey="value"
                  >
                    {vendorPieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: '8px', fontSize: '11px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-1 pt-2 border-t border-gray-100">
            {vendorPieData.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-gray-700 font-medium">{item.name}</span>
                </div>
                <span className="font-bold text-gray-900">{item.value.toLocaleString()} EGP</span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
