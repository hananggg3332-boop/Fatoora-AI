import React, { useState } from 'react';
import { 
  Search, 
  Bell, 
  Sun, 
  Moon, 
  User as UserIcon, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles,
  ChevronDown,
  Building2,
  Globe,
  Check,
  Menu
} from 'lucide-react';
import { User, CompanyProfile } from '../../types';
import { useTranslation } from 'react-i18next';
import { useCountry } from '../../context/CountryContext';

interface TopBarProps {
  activeTab: string;
  currentUser: User;
  companyProfile: CompanyProfile;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onOpenCopilot: () => void;
  onSearch: (term: string) => void;
  searchTerm: string;
  unreadNotificationsCount: number;
  onToggleMobileSidebar?: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeTab,
  currentUser,
  companyProfile,
  darkMode,
  setDarkMode,
  onOpenCopilot,
  onSearch,
  searchTerm,
  unreadNotificationsCount,
  onToggleMobileSidebar
}) => {
  const { t, i18n } = useTranslation();
  const { country, setCountryCode, supportedCountries } = useCountry();

  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);

  const toggleLanguage = () => {
    const newLang = i18n.language === 'ar' ? 'en' : 'ar';
    i18n.changeLanguage(newLang);
  };

  const formatTitle = (tab: string) => {
    switch (tab) {
      case 'dashboard': return t('dashboard.title');
      case 'upload': return t('upload.title');
      case 'review': return t('review.title');
      case 'reports': return t('reports.title');
      case 'team': return t('team.title');
      case 'subscription': return t('subscription.title');
      case 'settings': return t('settings.title');
      default: return t('app.title');
    }
  };

  const sampleNotifications = [
    { id: 1, type: 'warning', title: 'OCR Low Confidence', msg: 'Tax invoice requires manual Tax ID audit.', time: '10m ago' },
    { id: 2, type: 'alert', title: 'Duplicate Receipt Blocked', msg: 'Receipt #4821 blocked.', time: '1h ago' },
    { id: 3, type: 'success', title: 'Invoice Approved', msg: 'Invoice SAR 39,215 approved.', time: '3h ago' },
  ];

  const currentCountryName = i18n.language === 'ar' ? country.nameAr : country.nameEn;

  return (
    <header className="min-h-[64px] py-2 md:py-0 md:h-20 bg-white border-b border-[#EFE6DD] px-3 md:px-6 flex items-center justify-between sticky top-0 z-20 shadow-xs">
      {/* Page Title & Hamburger Menu */}
      <div className="flex items-center gap-2.5 min-w-0">
        {onToggleMobileSidebar && (
          <button
            onClick={onToggleMobileSidebar}
            className="lg:hidden p-2 rounded-xl bg-[#FFF9F3] border border-[#EFE6DD] text-gray-700 hover:text-[#FF6B00] transition-colors"
            title="Open Navigation Menu"
          >
            <Menu size={20} />
          </button>
        )}

        <div className="flex flex-col min-w-0">
          <div className="hidden sm:flex items-center gap-1.5 text-xs font-medium text-gray-400 truncate">
            <span>{t('app.title')}</span>
            <span>/</span>
            <span className="capitalize text-[#FF6B00] font-semibold">{t(`nav.${activeTab}`)}</span>
          </div>
          <h1 className="text-sm sm:text-base md:text-xl font-bold text-gray-900 tracking-tight flex items-center gap-2 mt-0.5 truncate">
            {formatTitle(activeTab)}
          </h1>
        </div>
      </div>

      {/* Right Actions & Controls */}
      <div className="flex items-center gap-1 sm:gap-2 md:gap-3 shrink-0">
        {/* Country Selector Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowCountryDropdown(!showCountryDropdown);
              setShowUserDropdown(false);
              setShowNotifications(false);
            }}
            className="flex items-center gap-1 sm:gap-2 px-2 sm:px-2.5 py-1.5 bg-[#FFF9F3] border border-[#EFE6DD] rounded-[10px] hover:border-[#FF6B00]/50 transition-all text-xs font-semibold text-gray-800"
            title="Choose Country & Tax System"
          >
            <span className="text-base leading-none">{country.flag}</span>
            <span className="hidden md:inline font-bold">{currentCountryName}</span>
            <span className="px-1.5 py-0.2 rounded bg-[#FF6B00]/10 text-[#FF6B00] text-[10px] font-extrabold hidden sm:inline">
              {country.vatRate}%
            </span>
            <ChevronDown size={12} className="text-gray-400" />
          </button>

          {showCountryDropdown && (
            <div className={`absolute ${i18n.language === 'ar' ? 'left-0' : 'right-0'} mt-2 w-64 bg-white border border-[#EFE6DD] rounded-[14px] shadow-2xl p-2 z-50 max-h-80 overflow-y-auto`}>
              <div className="px-2 py-1.5 border-b border-gray-100 mb-1 flex items-center justify-between">
                <span className="text-xs font-bold text-gray-900">{t('common.country')} / Tax System</span>
                <span className="text-[10px] text-gray-400 font-medium">11 Countries</span>
              </div>
              <div className="space-y-1">
                {supportedCountries.map((c) => {
                  const isSelected = c.code === country.code;
                  const cName = i18n.language === 'ar' ? c.nameAr : c.nameEn;
                  const cAuth = i18n.language === 'ar' ? c.taxAuthorityAr : c.taxAuthorityEn;
                  return (
                    <button
                      key={c.code}
                      onClick={() => {
                        setCountryCode(c.code);
                        setShowCountryDropdown(false);
                      }}
                      className={`w-full flex items-center justify-between p-2 rounded-lg text-xs text-left transition-colors ${
                        isSelected ? 'bg-[#FFF0E6] text-[#FF6B00] font-bold border border-[#FF6B00]/30' : 'hover:bg-[#FFF9F3] text-gray-700'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-lg leading-none">{c.flag}</span>
                        <div className="flex flex-col truncate">
                          <span className="font-semibold text-gray-900 truncate">{cName} ({c.currency})</span>
                          <span className="text-[10px] text-gray-400 truncate">{cAuth}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0 ml-2">
                        <span className="text-[10px] font-bold bg-[#FF6B00]/10 text-[#FF6B00] px-1.5 py-0.5 rounded-full">
                          {c.vatRate}%
                        </span>
                        {isSelected && <Check size={14} className="text-[#FF6B00]" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Language Switcher Button */}
        <button
          onClick={toggleLanguage}
          className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#FFF9F3] border border-[#EFE6DD] hover:border-[#D4AF37] rounded-[10px] text-xs font-bold text-gray-800 transition-colors"
          title="Switch Language / تغيير اللغة"
        >
          <Globe size={15} className="text-[#D4AF37]" />
          <span>{t('nav.switchLang')}</span>
        </button>

        {/* Search Bar */}
        <div className="relative hidden xl:block w-48">
          <Search className={`absolute ${i18n.language === 'ar' ? 'right-3' : 'left-3'} top-2.5 text-gray-400`} size={15} />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearch(e.target.value)}
            placeholder={i18n.language === 'ar' ? "بحث في الفواتير..." : "Search..."}
            className={`w-full bg-[#FFF9F3] border border-[#EFE6DD] rounded-[10px] ${i18n.language === 'ar' ? 'pr-8 pl-2' : 'pl-8 pr-2'} py-1.5 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#FF6B00] focus:bg-white transition-all`}
          />
        </div>

        {/* AI Financial Copilot Button */}
        <button
          onClick={onOpenCopilot}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] bg-gradient-to-r from-[#FF6B00] to-[#D4AF37] text-white text-xs font-semibold shadow-sm hover:opacity-95 transition-opacity"
          title="Open Fatoora AI Copilot"
        >
          <Sparkles size={14} />
          <span className="hidden sm:inline">{t('nav.aiCopilot')}</span>
        </button>

        {/* Dark Mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 text-gray-500 hover:text-gray-900 hover:bg-[#FFF9F3] rounded-[10px] border border-[#EFE6DD] transition-colors"
          title={darkMode ? "Light Mode" : "Dark Mode"}
        >
          {darkMode ? <Sun size={16} className="text-[#D4AF37]" /> : <Moon size={16} />}
        </button>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowCountryDropdown(false);
              setShowUserDropdown(false);
            }}
            className="relative p-2 text-gray-500 hover:text-gray-900 hover:bg-[#FFF9F3] rounded-[10px] border border-[#EFE6DD] transition-colors"
          >
            <Bell size={16} />
            {unreadNotificationsCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#FF6B00] text-white text-[9px] font-bold rounded-full flex items-center justify-center animate-bounce">
                {unreadNotificationsCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className={`absolute ${i18n.language === 'ar' ? 'left-0' : 'right-0'} mt-2 w-80 bg-white border border-[#EFE6DD] rounded-[14px] shadow-2xl p-3 z-50`}>
              <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                <span className="font-semibold text-xs text-gray-900">Notifications</span>
                <span className="text-[10px] bg-[#FF6B00]/10 text-[#FF6B00] font-bold px-2 py-0.5 rounded-full">
                  {sampleNotifications.length} New
                </span>
              </div>

              <div className="divide-y divide-gray-50 max-h-64 overflow-y-auto my-1">
                {sampleNotifications.map((n) => (
                  <div key={n.id} className="py-2 px-1 flex items-start gap-2 hover:bg-[#FFF9F3] rounded-lg transition-colors cursor-pointer">
                    {n.type === 'warning' && <AlertTriangle size={15} className="text-amber-500 shrink-0 mt-0.5" />}
                    {n.type === 'alert' && <AlertTriangle size={15} className="text-red-500 shrink-0 mt-0.5" />}
                    {n.type === 'success' && <CheckCircle2 size={15} className="text-emerald-500 shrink-0 mt-0.5" />}
                    <div className="flex flex-col min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-gray-900 truncate">{n.title}</span>
                        <span className="text-[9px] text-gray-400">{n.time}</span>
                      </div>
                      <p className="text-[11px] text-gray-500 leading-tight mt-0.5">{n.msg}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowUserDropdown(!showUserDropdown);
              setShowCountryDropdown(false);
              setShowNotifications(false);
            }}
            className="flex items-center gap-1.5 pl-2 pr-1 py-1 bg-[#FFF9F3] border border-[#EFE6DD] rounded-[12px] hover:border-[#FF6B00]/40 transition-colors"
          >
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-7 h-7 rounded-full object-cover ring-2 ring-[#FF6B00]/30"
            />
            <div className="hidden md:flex flex-col text-left">
              <span className="text-xs font-semibold text-gray-900 leading-tight">
                {currentUser.name}
              </span>
              <span className="text-[10px] text-gray-500 font-medium">
                {currentUser.role}
              </span>
            </div>
            <ChevronDown size={13} className="text-gray-400" />
          </button>

          {showUserDropdown && (
            <div className={`absolute ${i18n.language === 'ar' ? 'left-0' : 'right-0'} mt-2 w-56 bg-white border border-[#EFE6DD] rounded-[14px] shadow-2xl p-2 z-50`}>
              <div className="px-3 py-2 border-b border-gray-100">
                <p className="text-xs font-semibold text-gray-900">{currentUser.name}</p>
                <p className="text-[11px] text-gray-500 truncate">{currentUser.email}</p>
                <span className="inline-block mt-1 text-[10px] bg-[#D4AF37]/15 text-amber-800 font-semibold px-2 py-0.5 rounded-full">
                  {companyProfile.name}
                </span>
              </div>
              <div className="py-1 space-y-0.5">
                <div className="px-3 py-1.5 text-xs text-gray-600 hover:bg-[#FFF9F3] rounded-md flex items-center gap-2 cursor-pointer">
                  <UserIcon size={14} className="text-[#FF6B00]" />
                  <span>{t('team.title')}</span>
                </div>
                <div className="px-3 py-1.5 text-xs text-gray-600 hover:bg-[#FFF9F3] rounded-md flex items-center gap-2 cursor-pointer">
                  <Building2 size={14} className="text-[#D4AF37]" />
                  <span>{t('settings.title')}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

