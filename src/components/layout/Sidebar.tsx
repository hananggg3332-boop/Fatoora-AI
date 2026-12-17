import React from 'react';
import { 
  LayoutDashboard, 
  UploadCloud, 
  FileCheck2, 
  BarChart3, 
  Users, 
  CreditCard, 
  Settings, 
  LogOut, 
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Building2
} from 'lucide-react';
import { UserRole } from '../../types';
import { FatooraLogo } from '../common/FatooraLogo';
import { useTranslation } from 'react-i18next';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  pendingReviewCount: number;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  mobileOpen?: boolean;
  setMobileOpen?: (open: boolean) => void;
  onLogout: () => void;
  currentUserRole: UserRole;
  companyName: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  pendingReviewCount,
  collapsed,
  setCollapsed,
  mobileOpen = false,
  setMobileOpen,
  onLogout,
  currentUserRole,
  companyName
}) => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  const navItems = [
    { id: 'dashboard', label: t('nav.dashboard'), icon: LayoutDashboard },
    { id: 'upload', label: t('nav.upload'), icon: UploadCloud },
    { id: 'review', label: t('nav.review'), icon: FileCheck2, badge: pendingReviewCount },
    { id: 'reports', label: t('nav.reports'), icon: BarChart3 },
    { id: 'team', label: t('nav.team'), icon: Users },
    { id: 'subscription', label: t('nav.subscription'), icon: CreditCard },
    { id: 'settings', label: t('nav.settings'), icon: Settings },
  ];

  const handleTabClick = (id: string) => {
    setActiveTab(id);
    if (setMobileOpen) setMobileOpen(false);
  };

  const navContent = (
    <div className="flex flex-col justify-between h-full">
      <div>
        {/* Brand Header */}
        <div className="h-20 flex items-center justify-between px-4 border-b border-[#EFE6DD]/60">
          <FatooraLogo size="md" showText={!collapsed} />
          {setMobileOpen && (
            <button
              onClick={() => setMobileOpen(false)}
              className="lg:hidden p-1.5 text-gray-500 hover:text-gray-900 rounded-lg bg-gray-100"
            >
              <ChevronLeft size={18} className={isRtl ? 'rotate-180' : ''} />
            </button>
          )}
        </div>

        {/* Company Badge */}
        {!collapsed && (
          <div className="mx-3 my-3 p-2.5 bg-[#FFF9F3] border border-[#EFE6DD] rounded-[10px] flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md bg-[#FF6B00]/10 text-[#FF6B00] flex items-center justify-center shrink-0">
              <Building2 size={16} />
            </div>
            <div className="flex flex-col min-w-0">
              <p className="text-xs font-semibold text-gray-800 truncate" title={companyName}>
                {companyName}
              </p>
              <div className="flex items-center gap-1 text-[10px] text-gray-500 font-medium">
                <ShieldCheck size={11} className="text-[#FF6B00]" />
                <span className="truncate">{currentUserRole}</span>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Items */}
        <nav className="p-3 space-y-1 mt-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleTabClick(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-[12px] text-sm font-medium transition-all duration-200 group relative ${
                  isActive
                    ? 'bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/25'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-[#FFF9F3]'
                }`}
                title={collapsed ? item.label : undefined}
              >
                <Icon
                  size={19}
                  className={`shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                    isActive ? 'text-white' : 'text-gray-500 group-hover:text-[#FF6B00]'
                  }`}
                />
                {!collapsed && <span className="truncate">{item.label}</span>}

                {/* Badge if present */}
                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    className={`${isRtl ? 'mr-auto' : 'ml-auto'} text-xs font-bold px-2 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-white text-[#FF6B00]'
                        : 'bg-[#FF6B00] text-white shadow-sm'
                    } ${collapsed ? 'absolute top-1 right-1 px-1.5 py-0.2 text-[9px]' : ''}`}
                  >
                    {item.badge}
                  </span>
                )}

                {/* Active Indicator Line for collapsed mode */}
                {collapsed && isActive && (
                  <div className={`absolute ${isRtl ? 'left-0 rounded-r-full' : 'right-0 rounded-l-full'} top-2 bottom-2 w-1 bg-[#D4AF37]`} />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer / Logout */}
      <div className="p-3 border-t border-[#EFE6DD]">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-[12px] text-sm font-medium text-gray-500 hover:text-red-600 hover:bg-red-50 transition-colors"
          title={collapsed ? t('nav.logout') : undefined}
        >
          <LogOut size={19} className="shrink-0 text-gray-400 group-hover:text-red-500" />
          {!collapsed && <span>{t('nav.logout')}</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (lg and up) */}
      <aside 
        className={`hidden lg:flex relative bg-white border-r border-[#EFE6DD] flex-col justify-between transition-all duration-300 z-30 shrink-0 ${
          collapsed ? 'w-20' : 'w-[220px]'
        }`}
      >
        {/* Collapse Toggle Button */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={`absolute ${isRtl ? '-left-3' : '-right-3'} top-7 bg-white border border-[#EFE6DD] text-gray-500 hover:text-[#FF6B00] rounded-full p-1 shadow-sm transition-colors z-40 hidden md:flex items-center justify-center`}
          title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          {collapsed 
            ? (isRtl ? <ChevronLeft size={14} /> : <ChevronRight size={14} />) 
            : (isRtl ? <ChevronRight size={14} /> : <ChevronLeft size={14} />)}
        </button>

        {navContent}
      </aside>

      {/* Mobile Drawer Backdrop & Menu (< lg) */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div 
            onClick={() => setMobileOpen && setMobileOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity" 
          />
          <div className={`relative bg-white w-64 max-w-[80vw] h-full shadow-2xl flex flex-col z-50 ${
            isRtl ? 'mr-auto' : 'ml-0'
          }`}>
            {navContent}
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation Bar (Visible on mobile screens < md) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[#EFE6DD] px-2 py-1.5 flex items-center justify-around shadow-lg">
        {navItems.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleTabClick(item.id)}
              className={`flex flex-col items-center justify-center py-1 px-2 rounded-lg relative ${
                isActive ? 'text-[#FF6B00] font-bold' : 'text-gray-500'
              }`}
            >
              <Icon size={18} />
              <span className="text-[10px] mt-0.5 leading-none">{item.label}</span>
              {item.badge !== undefined && item.badge > 0 && (
                <span className="absolute -top-1 right-1 w-3.5 h-3.5 bg-[#FF6B00] text-white text-[8px] font-extrabold rounded-full flex items-center justify-center">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </>
  );
};

