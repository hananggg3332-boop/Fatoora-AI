import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Mail, 
  ArrowRight, 
  Building2,
  FileCheck2,
  Cpu,
  Layers,
  ArrowLeft,
  User as UserIcon,
  Globe,
  Sparkles,
  UserPlus,
  LogIn
} from 'lucide-react';
import { UserRole, User } from '../../types';
import { MOCK_USERS } from '../../data/mockData';
import { FatooraLogo } from '../common/FatooraLogo';
import { useTranslation } from 'react-i18next';
import { useCountry } from '../../context/CountryContext';

interface LoginPageProps {
  onLoginSuccess: (user: User) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const { t, i18n } = useTranslation();
  const { country, setCountryCode, setCustomCurrency, supportedCountries } = useCountry();
  const isRtl = i18n.language === 'ar';

  // Mode: 'login' (Sign In - Email & Password only) OR 'signup' (Create Account - Name, Email, Password, Tax Country & Custom Currency)
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');

  // Form Fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('sarah.j@almadinagroup.com');
  const [password, setPassword] = useState('••••••••••••');
  const [selectedCountryCode, setSelectedCountryCode] = useState(country.code);
  const [selectedCurrencyPreset, setSelectedCurrencyPreset] = useState('COUNTRY_DEFAULT');
  const [customCurrencyText, setCustomCurrencyText] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [selectedRoleUser, setSelectedRoleUser] = useState<User>(MOCK_USERS[1]); // Default Sarah Jenkins (Finance Manager)

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (authMode === 'signup') {
      // Apply selected country to global context
      setCountryCode(selectedCountryCode);

      // Determine operating currency to set
      if (selectedCurrencyPreset === 'COUNTRY_DEFAULT') {
        setCustomCurrency('');
      } else if (selectedCurrencyPreset === 'CUSTOM') {
        setCustomCurrency(customCurrencyText.trim());
      } else {
        setCustomCurrency(selectedCurrencyPreset);
      }

      // Create new user account object
      const newUser: User = {
        id: `user-${Date.now()}`,
        name: fullName || (isRtl ? 'حساب جديد' : 'New Account'),
        email: email,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
        role: 'Finance Manager' as UserRole,
        department: 'Finance & Accounting',
        status: 'active',
        joinedDate: new Date().toISOString().split('T')[0],
        lastActive: 'Just now',
      };

      onLoginSuccess(newUser);
    } else {
      // Standard Login mode (Email & Password only)
      const loggedUser: User = {
        ...selectedRoleUser,
        email: email || selectedRoleUser.email,
      };
      onLoginSuccess(loggedUser);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF9F3] flex items-center justify-center p-4 md:p-8 font-sans">
      <div className="w-full max-w-5xl bg-white border border-[#EFE6DD] rounded-[24px] shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[640px]">
        
        {/* Left Column: Enterprise Branding & Showcase */}
        <div className="lg:col-span-6 bg-gradient-to-br from-[#1F2937] via-[#2D3748] to-[#111827] text-white p-8 lg:p-12 flex flex-col justify-between relative overflow-hidden">
          {/* Subtle Orange & Gold ambient glows */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#FF6B00]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#D4AF37]/15 rounded-full blur-3xl pointer-events-none" />

          <div>
            {/* Header Brand */}
            <div>
              <FatooraLogo size="lg" variant="dark" />
            </div>

            {/* Hero Copy */}
            <div className="mt-8">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF6B00]/20 border border-[#FF6B00]/40 text-[#FF6B00] text-xs font-semibold mb-4">
                <Cpu size={14} /> AI OCR Engine v3.6
              </span>
              <h2 className="text-2xl lg:text-3xl font-extrabold tracking-tight leading-tight text-white">
                {isRtl ? 'إدارة الفواتير المؤسسية الذكية' : 'Autonomous Corporate Invoice Management'}
              </h2>
              <p className="mt-3 text-xs lg:text-sm text-gray-300 leading-relaxed">
                {isRtl 
                  ? 'استخراج بيانات البنود تلقائياً، كشف الفواتير المكررة فورياً، توزيع مراكز التكلفة، والالتزام بمتطلبات الفوترة الإلكترونية وضريبة القيمة المضافة.'
                  : 'Extract line items, detect duplicates in real-time, allocate cost centers, and stay 100% VAT compliant with institutional confidence.'}
              </p>
            </div>
          </div>

          {/* Feature Highlights Grid */}
          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-3 p-3 rounded-[12px] bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="p-2 rounded-lg bg-[#FF6B00]/20 text-[#FF6B00]">
                <FileCheck2 size={18} />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-white">
                  {isRtl ? 'استخراج ذكي فوري (OCR)' : 'Instant AI OCR Extractions'}
                </h4>
                <p className="text-[11px] text-gray-400">
                  {isRtl ? 'دقة تصل إلى 98.4% للمستندات والـ PDF والصور.' : '98.4% accuracy across PDF, PNG, and scanned receipts.'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-[12px] bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="p-2 rounded-lg bg-[#D4AF37]/20 text-[#D4AF37]">
                <Layers size={18} />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-white">
                  {isRtl ? 'توزيع متقدم لمراكز التكلفة' : 'Multi-Cost Center Distribution'}
                </h4>
                <p className="text-[11px] text-gray-400">
                  {isRtl ? 'توزيع الميزانيات آلياً على أقسام تقنية المعلومات، المالية واللوجستية.' : 'Automated budget split for IT, Audit, Finance & Supply Chain.'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-[12px] bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
                <ShieldCheck size={18} />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-white">
                  {isRtl ? 'صلاحيات وأدوار مؤسسية' : 'Enterprise Role Permissions'}
                </h4>
                <p className="text-[11px] text-gray-400">
                  {isRtl ? 'مسارات عمل مخصصة للمدير المالي، المحاسب، والمراجع.' : 'Owner, Finance Manager, Accountant & Auditor workflows.'}
                </p>
              </div>
            </div>
          </div>

          {/* Footer badge */}
          <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-gray-400">
            <span>{isRtl ? 'موثوق من أكثر من 450 شركة' : 'Trusted by 450+ Enterprise Teams'}</span>
            <span className="text-[#D4AF37]">{isRtl ? 'متوافق مع ZATCA والضرائب' : 'Stripe & ZATCA Ready'}</span>
          </div>
        </div>

        {/* Right Column: Interactive Login & Signup Form */}
        <div className="lg:col-span-6 p-6 lg:p-10 flex flex-col justify-between bg-white">
          <div>
            
            {/* Mode Switcher Tabs (تسجيل الدخول / إنشاء حساب) */}
            <div className="bg-[#FFF9F3] border border-[#EFE6DD] p-1 rounded-[14px] flex items-center mb-6">
              <button
                type="button"
                onClick={() => setAuthMode('login')}
                className={`flex-1 py-2 px-3 rounded-[10px] text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                  authMode === 'login'
                    ? 'bg-[#FF6B00] text-white shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <LogIn size={15} />
                <span>{isRtl ? 'تسجيل الدخول' : 'Sign In'}</span>
              </button>

              <button
                type="button"
                onClick={() => setAuthMode('signup')}
                className={`flex-1 py-2 px-3 rounded-[10px] text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                  authMode === 'signup'
                    ? 'bg-[#FF6B00] text-white shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <UserPlus size={15} />
                <span>{isRtl ? 'إنشاء حساب جديد' : 'Create Account'}</span>
              </button>
            </div>

            {/* Header Text */}
            <div>
              <h3 className="text-xl lg:text-2xl font-bold text-gray-900 tracking-tight">
                {authMode === 'signup'
                  ? (isRtl ? 'إنشاء حساب جديد في فاتورة AI' : 'Create Your FatooraAI Account')
                  : (isRtl ? 'تسجيل الدخول إلى حسابك' : 'Welcome Back to FatooraAI')}
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                {authMode === 'signup'
                  ? (isRtl ? 'أدخل اسمك، البريد، كلمة المرور والعملة لإنشاء حسابك الحسابي' : 'Enter your name, email, password, and currency to set up your ledger.')
                  : (isRtl ? 'أدخل البريد الإلكتروني وكلمة المرور للدخول مباشرة.' : 'Enter your email and password to access your account.')}
              </p>
            </div>

            {/* Quick Demo Selector for Login Mode */}
            {authMode === 'login' && (
              <div className="mt-4 bg-[#FFF9F3] border border-[#EFE6DD] p-2.5 rounded-[12px]">
                <span className="text-[10px] font-bold text-gray-600 uppercase tracking-wider block mb-1.5">
                  ⚡ {isRtl ? 'تخطي سريع للتجربة حسب الدور:' : 'Quick Demo Role Login:'}
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {MOCK_USERS.slice(0, 4).map((u) => {
                    const isSelected = selectedRoleUser.id === u.id;
                    return (
                      <button
                        type="button"
                        key={u.id}
                        onClick={() => {
                          setSelectedRoleUser(u);
                          setEmail(u.email);
                        }}
                        className={`px-2 py-1 rounded-[8px] text-left text-xs font-medium transition-all flex items-center gap-1.5 ${
                          isSelected
                            ? 'bg-[#FF6B00] text-white shadow-xs'
                            : 'bg-white border border-[#EFE6DD] text-gray-700 hover:border-[#FF6B00]'
                        }`}
                      >
                        <img src={u.avatar} alt={u.name} className="w-4 h-4 rounded-full object-cover shrink-0" />
                        <div className="truncate min-w-0">
                          <p className="font-semibold text-[10px] leading-tight truncate">{u.name.split(' ')[0]}</p>
                          <p className={`text-[8px] truncate ${isSelected ? 'text-white/80' : 'text-gray-500'}`}>{u.role}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Main Dynamic Auth Form */}
            <form onSubmit={handleFormSubmit} className="mt-4 space-y-3.5">
              
              {/* Field 1: Full Name (ONLY on Signup) */}
              {authMode === 'signup' && (
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    {isRtl ? 'الاسم بالكامل' : 'Full Name'}
                  </label>
                  <div className="relative">
                    <UserIcon className={`absolute ${isRtl ? 'right-3' : 'left-3'} top-3 text-gray-400`} size={16} />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className={`w-full bg-white border border-[#EFE6DD] rounded-[12px] ${isRtl ? 'pr-10 pl-4' : 'pl-10 pr-4'} py-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/20 transition-all`}
                      placeholder={isRtl ? 'مثال: سارة أحمد' : 'e.g. Sarah Ahmed'}
                    />
                  </div>
                </div>
              )}

              {/* Field 2: Email Address (On BOTH Signup and Login) */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {isRtl ? 'البريد الإلكتروني للعمل' : 'Work Email Address'}
                </label>
                <div className="relative">
                  <Mail className={`absolute ${isRtl ? 'right-3' : 'left-3'} top-3 text-gray-400`} size={16} />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full bg-white border border-[#EFE6DD] rounded-[12px] ${isRtl ? 'pr-10 pl-4' : 'pl-10 pr-4'} py-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/20 transition-all`}
                    placeholder="name@company.com"
                  />
                </div>
              </div>

              {/* Field 3: Password (On BOTH Signup and Login) */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  {isRtl ? 'كلمة المرور' : 'Password'}
                </label>
                <div className="relative">
                  <Lock className={`absolute ${isRtl ? 'right-3' : 'left-3'} top-3 text-gray-400`} size={16} />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`w-full bg-white border border-[#EFE6DD] rounded-[12px] ${isRtl ? 'pr-10 pl-4' : 'pl-10 pr-4'} py-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/20 transition-all`}
                    placeholder="••••••••••••"
                  />
                </div>
              </div>

              {/* Fields 4 & 5: Tax Country & Operating Currency (ONLY on Signup) */}
              {authMode === 'signup' && (
                <>
                  {/* Field 4: Tax Country & System */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      {isRtl ? 'الدولة والنظام الضريبي' : 'Tax Country & System'}
                    </label>
                    <div className="relative">
                      <Globe className={`absolute ${isRtl ? 'right-3' : 'left-3'} top-3 text-gray-400`} size={16} />
                      <select
                        value={selectedCountryCode}
                        onChange={(e) => setSelectedCountryCode(e.target.value)}
                        className={`w-full bg-white border border-[#EFE6DD] rounded-[12px] ${isRtl ? 'pr-10 pl-4' : 'pl-10 pr-4'} py-2.5 text-xs font-semibold text-gray-900 focus:outline-none focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/20 transition-all`}
                      >
                        {supportedCountries.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.flag} {isRtl ? c.nameAr : c.nameEn} - {c.vatRate}% {isRtl ? 'ضريبة' : 'VAT'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Field 5: Operating Currency */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      {isRtl ? 'عملة المعاملات الرئيسية' : 'Operating Currency'}
                    </label>
                    <div className="space-y-2">
                      <select
                        value={selectedCurrencyPreset}
                        onChange={(e) => setSelectedCurrencyPreset(e.target.value)}
                        className="w-full bg-white border border-[#EFE6DD] rounded-[12px] px-3 py-2.5 text-xs font-semibold text-gray-900 focus:outline-none focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/20 transition-all"
                      >
                        <option value="COUNTRY_DEFAULT">
                          {isRtl ? 'حسب دولة الحساب الحالية (تلقائي)' : 'Default for selected country (Auto)'}
                        </option>
                        <option value="USD">{isRtl ? 'الدولار الأمريكي (USD $)' : 'US Dollar (USD $)'}</option>
                        <option value="EUR">{isRtl ? 'اليورو الأوروبي (EUR €)' : 'Euro (EUR €)'}</option>
                        <option value="SAR">{isRtl ? 'الريال السعودي (SAR ر.س)' : 'Saudi Riyal (SAR)'}</option>
                        <option value="EGP">{isRtl ? 'الجنيه المصري (EGP ج.م)' : 'Egyptian Pound (EGP)'}</option>
                        <option value="AED">{isRtl ? 'الدرهم الإماراتي (AED د.إ)' : 'UAE Dirham (AED)'}</option>
                        <option value="KWD">{isRtl ? 'الدينار الكويتي (KWD د.ك)' : 'Kuwaiti Dinar (KWD)'}</option>
                        <option value="QAR">{isRtl ? 'الريال القطري (QAR ر.ق)' : 'Qatari Riyal (QAR)'}</option>
                        <option value="BHD">{isRtl ? 'الدينار البحريني (BHD د.ب)' : 'Bahraini Dinar (BHD)'}</option>
                        <option value="GBP">{isRtl ? 'الجنيه الإسترليني (GBP £)' : 'British Pound (GBP £)'}</option>
                        <option value="CUSTOM">{isRtl ? '✍️ عملة أخرى (إدخال يدوي)' : '✍️ Custom Currency (Type manually)'}</option>
                      </select>

                      {/* Custom Currency Text Input if CUSTOM selected */}
                      {selectedCurrencyPreset === 'CUSTOM' && (
                        <div className="relative">
                          <input
                            type="text"
                            required
                            value={customCurrencyText}
                            onChange={(e) => setCustomCurrencyText(e.target.value)}
                            placeholder={isRtl ? 'اكتب رمز العملة (مثال: CAD, CHF, AUD, د.ت)' : 'Enter currency code or symbol (e.g. CAD, CHF, AUD)'}
                            className={`w-full bg-[#FFF9F3] border border-[#FF6B00]/50 rounded-[12px] px-3 py-2.5 text-xs font-bold text-[#FF6B00] focus:outline-none focus:ring-2 focus:ring-[#FF6B00]/20 transition-all`}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </>
              )}

              {/* Options Row (Only on Login) */}
              {authMode === 'login' && (
                <div className="flex items-center justify-between text-xs pt-1">
                  <label className="flex items-center gap-2 text-gray-600 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 rounded border-gray-300 text-[#FF6B00] focus:ring-[#FF6B00]"
                    />
                    <span>{isRtl ? 'تذكرني لمدة 30 يوماً' : 'Remember me for 30 days'}</span>
                  </label>
                  <a href="#forgot" onClick={(e) => { e.preventDefault(); alert((isRtl ? "تم إرسال رابط إعادة تعيين كلمة المرور إلى " : "Password reset link sent to ") + email); }} className="text-[#FF6B00] font-semibold hover:underline">
                    {isRtl ? 'نسيت كلمة المرور؟' : 'Forgot Password?'}
                  </a>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3 mt-2 bg-[#FF6B00] hover:bg-[#E56000] text-white font-semibold text-sm rounded-[12px] shadow-md shadow-[#FF6B00]/25 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5"
              >
                <span>
                  {authMode === 'signup'
                    ? (isRtl ? 'إنشاء الحساب والبدء فوراً' : 'Create Account & Get Started')
                    : (isRtl ? 'تسجيل الدخول' : 'Sign In to Account')}
                </span>
                {isRtl ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
              </button>
            </form>

            {/* Toggle Link text at bottom */}
            <div className="mt-4 text-center">
              {authMode === 'signup' ? (
                <p className="text-xs text-gray-600">
                  {isRtl ? 'لديك حساب بالفعل؟' : 'Already have an account?'}{' '}
                  <button
                    type="button"
                    onClick={() => setAuthMode('login')}
                    className="text-[#FF6B00] font-bold hover:underline"
                  >
                    {isRtl ? 'تسجيل الدخول' : 'Sign In'}
                  </button>
                </p>
              ) : (
                <p className="text-xs text-gray-600">
                  {isRtl ? 'ليس لديك حساب؟' : "Don't have an account yet?"}{' '}
                  <button
                    type="button"
                    onClick={() => setAuthMode('signup')}
                    className="text-[#FF6B00] font-bold hover:underline"
                  >
                    {isRtl ? 'إنشاء حساب جديد' : 'Create New Account'}
                  </button>
                </p>
              )}
            </div>

          </div>

          <p className="mt-6 text-center text-[10px] text-gray-400">
            {isRtl 
              ? 'بتسجيل الدخول أو إنشاء حساب، فإنك توافق على شروط الخدمة وسياسة الخصوصية لفاتورة AI.'
              : 'By signing in or creating an account, you agree to FatooraAI Terms & Privacy Shield.'}
          </p>
        </div>

      </div>
    </div>
  );
};


