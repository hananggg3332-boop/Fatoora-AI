export type UserRole = 'Company Owner' | 'Admin' | 'Accountant' | 'Finance Manager' | 'Reviewer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  department: string;
  status: 'active' | 'inactive';
  joinedDate: string;
  lastActive: string;
}

export type InvoiceStatus = 'pending' | 'approved' | 'rejected' | 'draft';

export interface CostCenter {
  id: string;
  code: string;
  name: string;
  percentage: number;
  amount: number;
}

export interface LineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  amount: number;
  vatRate: number;
  vatAmount: number;
  costCenterCode: string;
}

export interface FieldConfidence {
  value: string | number;
  confidence: number; // 0 to 100
  fieldName: string;
  yellowFlag: boolean; // true if confidence < 80
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  supplierName: string;
  supplierTaxId: string;
  supplierAddress?: string;
  invoiceDate: string;
  dueDate: string;
  currency: string;
  subtotal: number;
  vatAmount: number;
  totalAmount: number;
  status: InvoiceStatus;
  costCenters: CostCenter[];
  lineItems: LineItem[];
  fileUrl: string;
  fileName: string;
  fileType: string;
  ocrAccuracy: number;
  isDuplicate: boolean;
  duplicateMatchId?: string;
  confidenceScores: Record<string, number>;
  aiNotes: string[];
  uploadedBy: string;
  createdAt: string;
  reviewedBy?: string;
  approvalDate?: string;
  rejectionReason?: string;
  branch?: string;
}

export interface CompanyProfile {
  name: string;
  logo: string;
  taxNumber: string;
  commercialRegistration: string;
  address: string;
  city: string;
  country: string;
  phone: string;
  email: string;
  currency: string;
  language: string;
  branches: string[];
  darkMode: boolean;
  twoFactorEnabled: boolean;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  user: string;
  role: UserRole;
  action: string;
  details: string;
  category: 'invoice' | 'user' | 'billing' | 'system';
}

export interface AIInsight {
  id: string;
  title: string;
  type: 'anomaly' | 'saving' | 'tax' | 'forecast';
  severity: 'high' | 'medium' | 'low' | 'info';
  message: string;
  actionText?: string;
  actionPayload?: string;
  timestamp: string;
}

export interface DashboardStats {
  totalInvoices: number;
  pendingInvoices: number;
  approvedInvoices: number;
  rejectedInvoices: number;
  totalExpenses: number;
  monthlySpending: number;
  ocrAccuracyAvg: number;
  duplicatesDetected: number;
  budgetUsagePercentage: number;
  vatClaimableAmount: number;
}
