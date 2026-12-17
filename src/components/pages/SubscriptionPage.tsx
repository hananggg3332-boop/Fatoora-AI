import React, { useState } from 'react';
import { 
  CreditCard, 
  Check, 
  Sparkles, 
  ShieldCheck, 
  Download, 
  Zap, 
  ArrowRight,
  Lock,
  Calendar,
  Layers
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useCountry } from '../../context/CountryContext';

interface SubscriptionPageProps {
  currentTier: 'Starter' | 'Business' | 'Enterprise';
  onUpgradePlan: (tier: 'Starter' | 'Business' | 'Enterprise') => void;
}

export const SubscriptionPage: React.FC<SubscriptionPageProps> = ({
  currentTier,
  onUpgradePlan
}) => {
  const { t, i18n } = useTranslation();
  const { formatCurrency, country } = useCountry();
  const isRtl = i18n.language === 'ar';

  const [isAnnual, setIsAnnual] = useState(true);

  const plans = [
    {
      name: isRtl ? 'الباقة الأساسية (Starter)' : 'Starter',
      tier: 'Starter' as const,
      priceMonthly: 1499,
      priceAnnual: 1199,
      invoicesLimit: isRtl ? '250 فاتورة / شهرياً' : '250 Invoices / mo',
      usersLimit: isRtl ? 'حتى 3 مستخدمين' : 'Up to 3 Users',
      ocrTier: isRtl ? 'دقة استخراج OCR قياسية (96%)' : 'Standard OCR Accuracy (96%)',
      features: isRtl ? [
        'استخراج بيانات الفواتير بالذكاء الاصطناعي',
        'حساب ضريبة القيمة المضافة آلياً',
        'توزيع لـ 2 مراكز تكلفة',
        'تصدير تقارير PDF و Excel قياسية',
        'دعم فني عبر البريد الإلكتروني',
      ] : [
        'AI OCR Invoice Extraction',
        'VAT Calculation',
        '2 Cost Center Allocations',
        'Standard PDF & Excel Exports',
        'Email Support',
      ],
    },
    {
      name: isRtl ? 'باقة الأعمال المؤسسية (Business)' : 'Business Enterprise',
      tier: 'Business' as const,
      popular: true,
      priceMonthly: 3999,
      priceAnnual: 3199,
      invoicesLimit: isRtl ? '2,500 فاتورة / شهرياً' : '2,500 Invoices / mo',
      usersLimit: isRtl ? 'حتى 15 مستخدماً' : 'Up to 15 Users',
      ocrTier: isRtl ? 'محرك Gemini 3.6 Vision المتطور (99.2%)' : 'Advanced Gemini 3.6 Vision (99.2%)',
      features: isRtl ? [
        'توزيع مفتوح لمراكز التكلفة بالذكاء الاصطناعي',
        'تنبيهات فورية لمنع تكرار الفواتير',
        'صلاحيات دقيقة للفرق والأدوار (RBAC)',
        'مولد تقارير المراجعة الفورية والإقرارات',
        'ربط بوابة Stripe والخدمات المصرفية',
        'دعم فني أولوية 24/7',
      ] : [
        'Unlimited AI Cost Center Distribution',
        'Real-time Duplicate Prevention Alerting',
        'Granular Role-Based Permissions (RBAC)',
        'Tax Audit Report Generator',
        'Stripe & Banking API Connectors',
        '24/7 Priority Support',
      ],
    },
    {
      name: isRtl ? 'باقة الشركات الكبرى (Enterprise Scale)' : 'Enterprise Scale',
      tier: 'Enterprise' as const,
      priceMonthly: 9999,
      priceAnnual: 7999,
      invoicesLimit: isRtl ? 'عدد غير محدود من الفواتير' : 'Unlimited Invoices',
      usersLimit: isRtl ? 'مستخدمين وفروع غير محدودة' : 'Unlimited Users & Branches',
      ocrTier: isRtl ? 'نموذج ذكاء اصطناعي مخصص للشركة' : 'Custom Fine-Tuned Gemini LLM',
      features: isRtl ? [
        'مهندس حلول مخصص للشركة',
        'ربط مباشر مع أنظمة SAP و Oracle',
        'ضمان تشغيل بنسبة 99.99%',
        'شهادة الامتثال للأمان وتشفير البيانات',
        'استضافة خاصة ومستقلة VPC',
      ] : [
        'Dedicated Solutions Architect',
        'Custom SAP / Oracle ERP Middleware Sync',
        'SLA 99.99% Uptime Guarantee',
        'SOC2 Type II Certified',
        'On-Premise Dedicated VPC Deployment',
      ],
    },
  ];

  const paymentHistory = [
    { id: 'INV-SUB-101', date: '2026-07-01', plan: isRtl ? 'باقة الأعمال (سنوي)' : 'Business Plan (Annual)', amount: formatCurrency(38388), status: isRtl ? 'مدفوع' : 'Paid' },
    { id: 'INV-SUB-099', date: '2025-07-01', plan: isRtl ? 'باقة الأعمال (سنوي)' : 'Business Plan (Annual)', amount: formatCurrency(38388), status: isRtl ? 'مدفوع' : 'Paid' },
  ];

  return (
    <div className="space-[#FFF9F3] p-4 md:p-6 space-y-6 max-w-7xl mx-auto font-sans">
      
      {/* Current Subscription Active Banner */}
      <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 border border-[#D4AF37]/40 text-white rounded-[18px] p-6 shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-[14px] bg-gradient-to-br from-[#FF6B00] to-[#D4AF37] flex items-center justify-center text-white shadow-lg shrink-0">
            <Zap size={24} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs bg-[#D4AF37]/20 text-[#D4AF37] font-bold px-2.5 py-0.5 rounded-full border border-[#D4AF37]/40">
                {isRtl ? `الباقة الحالية: ${currentTier.toUpperCase()}` : `ACTIVE PLAN: ${currentTier.toUpperCase()}`}
              </span>
              <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                <Check size={14} /> {isRtl ? 'الاشتراك نشط وعبر بوابات الدفع الآمنة' : 'Stripe Subscription Connected'}
              </span>
            </div>
            <h2 className="text-xl font-bold text-white mt-1">
              {isRtl ? `اشتراك ${currentTier} مفعل وجاهز للعمل` : `${currentTier} Enterprise Subscription Active`}
            </h2>
            <p className="text-xs text-gray-300 mt-0.5">
              {isRtl 
                ? 'يتجدد تلقائياً في 1 يوليو 2027 • تم استخدام 1,420 / 2,500 فاتورة هذا الشهر' 
                : 'Renews automatically on July 1, 2027 • Used 1,420 / 2,500 Invoices this month'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-[#D4AF37] bg-white/10 px-3 py-1.5 rounded-lg border border-white/10">
            {isRtl ? 'بطاقة الائتمان تنتهي بـ •••• 8821' : 'Credit Card ending in •••• 8821'}
          </span>
        </div>
      </div>

      {/* Plan Tier Selection Header */}
      <div className="text-center max-w-xl mx-auto space-y-2 pt-2">
        <h3 className="text-2xl font-bold text-gray-900">
          {isRtl ? 'باقات اشتراك مرنة تناسب حجم أعمالك' : 'Flexible Pricing for Growing Accounting Teams'}
        </h3>
        <p className="text-xs text-gray-500">
          {isRtl 
            ? 'ترقية فورية لسعة معالجة الفواتير وميزات الذكاء الاصطناعي مع إمكانية التبديل في أي وقت.' 
            : 'Scale your invoice processing volume seamlessly with instant Gemini OCR upgrades.'}
        </p>

        {/* Monthly / Annual Toggle */}
        <div className="inline-flex items-center bg-white border border-[#EFE6DD] p-1 rounded-full shadow-xs mt-3">
          <button
            onClick={() => setIsAnnual(false)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              !isAnnual ? 'bg-[#FF6B00] text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {isRtl ? 'الدفع الشهري' : 'Monthly Billing'}
          </button>
          <button
            onClick={() => setIsAnnual(true)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1 ${
              isAnnual ? 'bg-[#FF6B00] text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <span>{isRtl ? 'الدفع السنوي' : 'Annual Billing'}</span>
            <span className="text-[9px] bg-[#D4AF37] text-gray-900 px-1.5 py-0.2 rounded-full font-bold">
              {isRtl ? 'توفير 20%' : 'Save 20%'}
            </span>
          </button>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((p) => {
          const isCurrent = currentTier === p.tier;
          const price = isAnnual ? p.priceAnnual : p.priceMonthly;

          return (
            <div
              key={p.tier}
              className={`bg-white rounded-[20px] p-6 shadow-xs border relative flex flex-col justify-between transition-all ${
                p.popular
                  ? 'border-2 border-[#FF6B00] shadow-xl scale-[1.02]'
                  : 'border-[#EFE6DD]'
              }`}
            >
              {p.popular && (
                <div className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-[#FF6B00] to-[#D4AF37] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                  {isRtl ? 'الأكثر اختياراً للشركات' : 'Most Popular Enterprise Choice'}
                </div>
              )}

              <div>
                <div className="flex items-center justify-between">
                  <h4 className="text-lg font-bold text-gray-900">{p.name}</h4>
                  {isCurrent && (
                    <span className="text-[10px] font-bold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">
                      {isRtl ? 'الباقة الحالية' : 'Current'}
                    </span>
                  )}
                </div>

                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-2xl font-extrabold text-gray-900">{formatCurrency(price)}</span>
                  <span className="text-xs text-gray-500 font-medium">{isRtl ? '/ شهرياً' : '/ month'}</span>
                </div>

                <p className="text-[11px] text-gray-500 mt-1">
                  {isRtl 
                    ? (isAnnual ? 'تُحسب سنوياً' : 'تُحسب شهرياً') 
                    : `Billed ${isAnnual ? 'annually' : 'monthly'}`}
                </p>

                <div className="my-5 pt-4 border-t border-gray-100 space-y-2 text-xs">
                  <div className="font-bold text-gray-800">{p.invoicesLimit}</div>
                  <div className="text-gray-600">{p.usersLimit}</div>
                  <div className="text-[#FF6B00] font-semibold">{p.ocrTier}</div>
                </div>

                <ul className="space-y-2.5 text-xs text-gray-600 border-t border-gray-100 pt-4">
                  {p.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check size={15} className="text-emerald-500 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => onUpgradePlan(p.tier)}
                disabled={isCurrent}
                className={`w-full mt-6 py-2.5 rounded-[12px] text-xs font-bold transition-all shadow-sm ${
                  isCurrent
                    ? 'bg-gray-100 text-gray-400 cursor-default'
                    : p.popular
                    ? 'bg-[#FF6B00] hover:bg-[#E56000] text-white shadow-md shadow-[#FF6B00]/25'
                    : 'bg-[#FFF9F3] border border-[#EFE6DD] hover:border-[#FF6B00] text-gray-800'
                }`}
              >
                {isCurrent 
                  ? (isRtl ? 'الباقة المفعلة الآن' : 'Active Plan') 
                  : (isRtl ? `الترقية إلى ${p.name}` : `Upgrade to ${p.name}`)}
              </button>
            </div>
          );
        })}
      </div>

      {/* Stripe Payment Method & Billing History */}
      <div className="bg-white border border-[#EFE6DD] rounded-[16px] p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-[#EFE6DD] pb-3">
          <div className="flex items-center gap-2">
            <CreditCard size={18} className="text-[#FF6B00]" />
            <h3 className="text-sm font-bold text-gray-900">
              {isRtl ? 'سجل الفواتير والدفعات السابقة' : 'Billing History & Invoices'}
            </h3>
          </div>
          <span className="text-xs text-gray-400 font-medium">
            {isRtl ? 'معاملات آمنة ومشفرة عبر Stripe' : 'Stripe Payment Gateway Secured'}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className={`w-full text-xs ${isRtl ? 'text-right' : 'text-left'}`}>
            <thead className="bg-[#FFF9F3] text-gray-600 border-b border-[#EFE6DD] font-semibold">
              <tr>
                <th className="py-2.5 px-4">{isRtl ? 'رقم الفاتورة' : 'Invoice ID'}</th>
                <th className="py-2.5 px-4">{isRtl ? 'التاريخ' : 'Date'}</th>
                <th className="py-2.5 px-4">{isRtl ? 'وصف الباقة' : 'Plan Description'}</th>
                <th className="py-2.5 px-4">{isRtl ? 'المبلغ' : 'Amount'}</th>
                <th className="py-2.5 px-4">{isRtl ? 'الحالة' : 'Status'}</th>
                <th className={`py-2.5 px-4 ${isRtl ? 'text-left' : 'text-right'}`}>{isRtl ? 'الإيصال' : 'Receipt'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE6DD]">
              {paymentHistory.map((h) => (
                <tr key={h.id}>
                  <td className="py-3 px-4 font-bold text-gray-900">{h.id}</td>
                  <td className="py-3 px-4 text-gray-600">{h.date}</td>
                  <td className="py-3 px-4 text-gray-700 font-medium">{h.plan}</td>
                  <td className="py-3 px-4 font-bold text-gray-900">{h.amount}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700">
                      {h.status}
                    </span>
                  </td>
                  <td className={`py-3 px-4 ${isRtl ? 'text-left' : 'text-right'}`}>
                    <button 
                      onClick={() => alert((isRtl ? "جاري تحميل إيصال الفاتورة " : "Downloading PDF receipt for ") + h.id)} 
                      className="text-[#FF6B00] font-semibold hover:underline inline-flex items-center gap-1"
                    >
                      <Download size={13} /> PDF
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
