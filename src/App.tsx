import React, { useState, useEffect } from 'react';
import './i18n';
import { CountryProvider } from './context/CountryContext';
import { Sidebar } from './components/layout/Sidebar';
import { TopBar } from './components/layout/TopBar';
import { LoginPage } from './components/pages/LoginPage';
import { DashboardPage } from './components/pages/DashboardPage';
import { UploadPage } from './components/pages/UploadPage';
import { ReviewPage } from './components/pages/ReviewPage';
import { ReportsPage } from './components/pages/ReportsPage';
import { TeamPage } from './components/pages/TeamPage';
import { SubscriptionPage } from './components/pages/SubscriptionPage';
import { SettingsPage } from './components/pages/SettingsPage';
import { ExportModal } from './components/modals/ExportModal';
import { AICopilotDrawer } from './components/ai/AICopilotDrawer';

import { 
  MOCK_INVOICES, 
  MOCK_USERS, 
  MOCK_ACTIVITY_LOGS, 
  MOCK_AI_INSIGHTS, 
  INITIAL_COMPANY_PROFILE 
} from './data/mockData';
import { Invoice, User, ActivityLog, AIInsight, CompanyProfile, UserRole } from './types';
import { CheckCircle2, AlertTriangle, X } from 'lucide-react';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true); // Starts logged in for instant preview, can click logout to see login page!
  const [currentUser, setCurrentUser] = useState<User>(MOCK_USERS[1]); // Sarah Jenkins (Finance Manager)
  const [companyProfile, setCompanyProfile] = useState<CompanyProfile>(INITIAL_COMPANY_PROFILE);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  
  // App State Data
  const [invoices, setInvoices] = useState<Invoice[]>(MOCK_INVOICES);
  const [selectedReviewInvoice, setSelectedReviewInvoice] = useState<Invoice>(MOCK_INVOICES[0]);
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(MOCK_ACTIVITY_LOGS);
  const [aiInsights, setAiInsights] = useState<AIInsight[]>(MOCK_AI_INSIGHTS);
  
  // Layout & UI
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isCopilotOpen, setIsCopilotOpen] = useState<boolean>(false);
  const [isLoadingInsights, setIsLoadingInsights] = useState<boolean>(false);
  
  // Modals & Toasts
  const [exportModal, setExportModal] = useState<{ isOpen: boolean; type: 'pdf' | 'excel' }>({ isOpen: false, type: 'pdf' });
  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'warning' } | null>(null);

  const showToast = (text: string, type: 'success' | 'warning' = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Compute pending review count
  const pendingCount = invoices.filter(i => i.status === 'pending').length;

  // Search filter applied to invoices
  const filteredInvoices = invoices.filter(inv => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    return (
      inv.invoiceNumber.toLowerCase().includes(term) ||
      inv.supplierName.toLowerCase().includes(term) ||
      inv.supplierTaxId.toLowerCase().includes(term)
    );
  });

  // Action Handlers
  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
    setActiveTab('dashboard');
    showToast(`Welcome back, ${user.name}! Switched to ${user.role} workspace.`);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  const handleInvoiceUploaded = (newInvoice: Invoice) => {
    setInvoices(prev => [newInvoice, ...prev]);
    setSelectedReviewInvoice(newInvoice);
    
    // Add activity log
    const newLog: ActivityLog = {
      id: `act-${Date.now()}`,
      timestamp: new Date().toLocaleString(),
      user: currentUser.name,
      role: currentUser.role,
      action: 'Uploaded Invoice',
      details: `Uploaded ${newInvoice.fileName} (${newInvoice.currency} ${newInvoice.totalAmount.toLocaleString()})`,
      category: 'invoice',
    };
    setActivityLogs(prev => [newLog, ...prev]);
    showToast(`Invoice ${newInvoice.invoiceNumber} uploaded & scanned successfully!`);
  };

  const handleApproveInvoice = (inv: Invoice) => {
    setInvoices(prev => prev.map(i => i.id === inv.id ? { ...inv, status: 'approved', reviewedBy: currentUser.name, approvalDate: new Date().toISOString() } : i));
    
    const newLog: ActivityLog = {
      id: `act-${Date.now()}`,
      timestamp: new Date().toLocaleString(),
      user: currentUser.name,
      role: currentUser.role,
      action: 'Approved Invoice',
      details: `Approved ${inv.supplierName} #${inv.invoiceNumber} (${inv.currency} ${inv.totalAmount.toLocaleString()})`,
      category: 'invoice',
    };
    setActivityLogs(prev => [newLog, ...prev]);
    showToast(`Invoice ${inv.invoiceNumber} approved & posted to ledger!`);
    setActiveTab('dashboard');
  };

  const handleRejectInvoice = (inv: Invoice, reason: string) => {
    setInvoices(prev => prev.map(i => i.id === inv.id ? { ...inv, status: 'rejected', rejectionReason: reason, reviewedBy: currentUser.name } : i));
    
    const newLog: ActivityLog = {
      id: `act-${Date.now()}`,
      timestamp: new Date().toLocaleString(),
      user: currentUser.name,
      role: currentUser.role,
      action: 'Rejected Invoice',
      details: `Rejected ${inv.invoiceNumber} - Reason: ${reason}`,
      category: 'invoice',
    };
    setActivityLogs(prev => [newLog, ...prev]);
    showToast(`Invoice ${inv.invoiceNumber} rejected. Audit log updated.`, 'warning');
    setActiveTab('dashboard');
  };

  const handleSaveDraftInvoice = (updatedInv: Invoice) => {
    setInvoices(prev => prev.map(i => i.id === updatedInv.id ? updatedInv : i));
    setSelectedReviewInvoice(updatedInv);
    showToast(`Draft edits saved for ${updatedInv.invoiceNumber}.`);
  };

  const handleRefreshInsights = async () => {
    setIsLoadingInsights(true);
    try {
      const savedCountry = localStorage.getItem('fatoora_country') || 'EG';
      const savedLang = localStorage.getItem('fatoora_language') || 'ar';
      const response = await fetch('/api/ai/financial-insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ invoicesSummary: invoices, country: savedCountry, language: savedLang }),
      });
      const data = await response.json();
      if (data.success && data.insights) {
        setAiInsights(data.insights);
        showToast("AI Financial Insights recalculated with Gemini 3.6.");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoadingInsights(false);
    }
  };

  const handleInviteUser = (name: string, email: string, role: UserRole, department: string) => {
    const newUser: User = {
      id: `usr-${Date.now()}`,
      name,
      email,
      role,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
      department,
      status: 'active',
      joinedDate: new Date().toISOString().split('T')[0],
      lastActive: 'Just now',
    };
    setUsers(prev => [...prev, newUser]);

    const newLog: ActivityLog = {
      id: `act-${Date.now()}`,
      timestamp: new Date().toLocaleString(),
      user: currentUser.name,
      role: currentUser.role,
      action: 'User Invited',
      details: `Invited ${name} (${role}) to ${companyProfile.name}`,
      category: 'user',
    };
    setActivityLogs(prev => [newLog, ...prev]);
    showToast(`Invitation sent to ${name} (${role}).`);
  };

  const handleToggleUserStatus = (userId: string) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, status: u.status === 'active' ? 'inactive' : 'active' } : u));
    showToast("User access status updated.");
  };

  const handleUpgradePlan = (tier: 'Starter' | 'Business' | 'Enterprise') => {
    showToast(`Subscription upgraded to ${tier} Plan via Stripe connector!`);
  };

  // Render Login Page if unauthenticated
  if (!isAuthenticated) {
    return (
      <CountryProvider>
        <LoginPage onLoginSuccess={handleLoginSuccess} />
      </CountryProvider>
    );
  }

  return (
    <CountryProvider>
      <div className={`min-h-screen flex font-sans transition-colors duration-200 ${
        darkMode ? 'bg-gray-950 text-white' : 'bg-[#FFF9F3] text-gray-900'
      }`}>
        
        {/* Sidebar Component */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          pendingReviewCount={pendingCount}
          collapsed={sidebarCollapsed}
          setCollapsed={setSidebarCollapsed}
          mobileOpen={mobileSidebarOpen}
          setMobileOpen={setMobileSidebarOpen}
          onLogout={handleLogout}
          currentUserRole={currentUser.role}
          companyName={companyProfile.name}
        />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 min-h-screen overflow-x-hidden">
          
          {/* TopBar Component */}
          <TopBar
            activeTab={activeTab}
            currentUser={currentUser}
            companyProfile={companyProfile}
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            onOpenCopilot={() => setIsCopilotOpen(true)}
            onSearch={setSearchTerm}
            searchTerm={searchTerm}
            unreadNotificationsCount={3}
            onToggleMobileSidebar={() => setMobileSidebarOpen(!mobileSidebarOpen)}
          />

          {/* Global Toast Banner */}
          {toastMessage && (
            <div className="fixed top-24 right-6 z-50 animate-bounce">
              <div className={`p-3.5 rounded-[12px] shadow-xl border flex items-center gap-3 text-xs font-bold ${
                toastMessage.type === 'warning'
                  ? 'bg-amber-500 text-white border-amber-600'
                  : 'bg-emerald-600 text-white border-emerald-700'
              }`}>
                {toastMessage.type === 'warning' ? <AlertTriangle size={16} /> : <CheckCircle2 size={16} />}
                <span>{toastMessage.text}</span>
                <button onClick={() => setToastMessage(null)} className="ml-2 hover:opacity-75">
                  <X size={14} />
                </button>
              </div>
            </div>
          )}

          {/* Page Switcher View */}
          <main className="flex-1 p-2 md:p-6 pb-20 md:pb-6 overflow-y-auto">
            {activeTab === 'dashboard' && (
              <DashboardPage
                invoices={filteredInvoices}
                aiInsights={aiInsights}
                onNavigate={setActiveTab}
                onSelectInvoiceForReview={(inv) => {
                  setSelectedReviewInvoice(inv);
                  setActiveTab('review');
                }}
                onRefreshInsights={handleRefreshInsights}
                isLoadingInsights={isLoadingInsights}
                onExportExcel={() => setExportModal({ isOpen: true, type: 'excel' })}
                onExportPDF={() => setExportModal({ isOpen: true, type: 'pdf' })}
              />
            )}

            {activeTab === 'upload' && (
              <UploadPage
                onInvoiceUploaded={handleInvoiceUploaded}
                onNavigateToReview={(inv) => {
                  setSelectedReviewInvoice(inv);
                  setActiveTab('review');
                }}
              />
            )}

            {activeTab === 'review' && (
              <ReviewPage
                invoice={selectedReviewInvoice}
                allInvoices={invoices}
                onSelectInvoice={setSelectedReviewInvoice}
                onApproveInvoice={handleApproveInvoice}
                onRejectInvoice={handleRejectInvoice}
                onSaveDraftInvoice={handleSaveDraftInvoice}
                onAskCopilotAboutInvoice={(inv) => {
                  setIsCopilotOpen(true);
                }}
              />
            )}

            {activeTab === 'reports' && (
              <ReportsPage
                invoices={filteredInvoices}
                onExportExcel={() => setExportModal({ isOpen: true, type: 'excel' })}
                onExportPDF={() => setExportModal({ isOpen: true, type: 'pdf' })}
                onExportCSV={() => showToast("Exporting CSV invoice ledger statement...")}
              />
            )}

            {activeTab === 'team' && (
              <TeamPage
                users={users}
                activityLogs={activityLogs}
                onInviteUser={handleInviteUser}
                onToggleUserStatus={handleToggleUserStatus}
                currentUserRole={currentUser.role}
              />
            )}

            {activeTab === 'subscription' && (
              <SubscriptionPage
                currentTier="Business"
                onUpgradePlan={handleUpgradePlan}
              />
            )}

            {activeTab === 'settings' && (
              <SettingsPage
                profile={companyProfile}
                onUpdateProfile={(updated) => {
                  setCompanyProfile(updated);
                  showToast("Company profile updated successfully.");
                }}
                darkMode={darkMode}
                setDarkMode={setDarkMode}
              />
            )}
          </main>
        </div>

        {/* Export Modal */}
        <ExportModal
          isOpen={exportModal.isOpen}
          onClose={() => setExportModal({ ...exportModal, isOpen: false })}
          type={exportModal.type}
          invoices={invoices}
          companyProfile={companyProfile}
        />

        {/* AI Financial Copilot Drawer */}
        <AICopilotDrawer
          isOpen={isCopilotOpen}
          onClose={() => setIsCopilotOpen(false)}
          invoices={invoices}
        />

      </div>
    </CountryProvider>
  );
}

