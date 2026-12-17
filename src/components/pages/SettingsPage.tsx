import React, { useState } from 'react';
import { 
  Building2, 
  Globe, 
  Bell, 
  ShieldCheck, 
  Key, 
  Save, 
  Upload, 
  Plus, 
  Trash2, 
  Moon, 
  Sun, 
  Copy, 
  Check,
  Lock
} from 'lucide-react';
import { CompanyProfile } from '../../types';

interface SettingsPageProps {
  profile: CompanyProfile;
  onUpdateProfile: (updated: CompanyProfile) => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({
  profile,
  onUpdateProfile,
  darkMode,
  setDarkMode
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'localization' | 'notifications' | 'security' | 'api'>('profile');
  const [formData, setFormData] = useState<CompanyProfile>(profile);
  const [newBranch, setNewBranch] = useState('');
  const [apiKeyGenerated, setApiKeyGenerated] = useState('fatoora_live_sk_94821098420194821');
  const [copiedKey, setCopiedKey] = useState(false);
  const [saveSuccessMessage, setSaveSuccessMessage] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(formData);
    setSaveSuccessMessage(true);
    setTimeout(() => setSaveSuccessMessage(false), 3000);
  };

  const addBranch = () => {
    if (newBranch && !formData.branches.includes(newBranch)) {
      setFormData(prev => ({ ...prev, branches: [...prev.branches, newBranch] }));
      setNewBranch('');
    }
  };

  const removeBranch = (bName: string) => {
    setFormData(prev => ({ ...prev, branches: prev.branches.filter(b => b !== bName) }));
  };

  return (
    <div className="space-[#FFF9F3] p-4 md:p-6 space-y-6 max-w-6xl mx-auto font-sans">
      
      {/* Settings Navigation Bar */}
      <div className="bg-white border border-[#EFE6DD] rounded-[16px] p-2 shadow-xs flex flex-wrap gap-1">
        {[
          { id: 'profile', label: 'Company Profile', icon: Building2 },
          { id: 'localization', label: 'Currency & Preferences', icon: Globe },
          { id: 'notifications', label: 'Audit Alerts', icon: Bell },
          { id: 'security', label: 'Security & 2FA', icon: ShieldCheck },
          { id: 'api', label: 'ERP API Keys', icon: Key },
        ].map((t) => {
          const Icon = t.icon;
          const isActive = activeTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-[12px] text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-[#FF6B00] text-white shadow-xs'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-[#FFF9F3]'
              }`}
            >
              <Icon size={16} />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {saveSuccessMessage && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 rounded-[12px] text-xs font-bold flex items-center justify-between animate-fade-in">
          <span>✓ Settings updated successfully across enterprise endpoints.</span>
        </div>
      )}

      {/* Main Settings Panel */}
      <form onSubmit={handleSave} className="bg-white border border-[#EFE6DD] rounded-[18px] p-6 shadow-xs space-y-6">
        
        {/* TAB 1: COMPANY PROFILE */}
        {activeTab === 'profile' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-[#EFE6DD] pb-3">
              <div>
                <h3 className="text-base font-bold text-gray-900">Corporate Identity & Tax Info</h3>
                <p className="text-xs text-gray-500">Official company details printed on Egyptian ETA e-invoices (مصلحة الضرائب المصرية)</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-semibold text-gray-700 mb-1">Company Legal Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#FFF9F3] border border-[#EFE6DD] rounded-[10px] p-2.5 text-xs text-gray-900 font-semibold focus:outline-none focus:border-[#FF6B00]"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">ETA Tax Registration Number (TRN / الرقم الضريبي)</label>
                <input
                  type="text"
                  value={formData.taxNumber}
                  onChange={(e) => setFormData({ ...formData, taxNumber: e.target.value })}
                  className="w-full bg-[#FFF9F3] border border-[#EFE6DD] rounded-[10px] p-2.5 text-xs text-gray-900 font-semibold focus:outline-none focus:border-[#FF6B00]"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Commercial Registration (CR / السجل التجاري)</label>
                <input
                  type="text"
                  value={formData.commercialRegistration}
                  onChange={(e) => setFormData({ ...formData, commercialRegistration: e.target.value })}
                  className="w-full bg-[#FFF9F3] border border-[#EFE6DD] rounded-[10px] p-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#FF6B00]"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Official Finance Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#FFF9F3] border border-[#EFE6DD] rounded-[10px] p-2.5 text-xs text-gray-900 font-semibold focus:outline-none focus:border-[#FF6B00]"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block font-semibold text-gray-700 mb-1">Registered Address</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full bg-[#FFF9F3] border border-[#EFE6DD] rounded-[10px] p-2.5 text-xs text-gray-900 font-semibold focus:outline-none focus:border-[#FF6B00]"
                />
              </div>
            </div>

            {/* Branches Management */}
            <div className="pt-4 border-t border-[#EFE6DD] space-y-3">
              <h4 className="text-xs font-bold text-gray-900">Registered Corporate Branches</h4>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={newBranch}
                  onChange={(e) => setNewBranch(e.target.value)}
                  placeholder="e.g. 6th of October Logistics Hub"
                  className="bg-[#FFF9F3] border border-[#EFE6DD] rounded-[10px] px-3 py-2 text-xs text-gray-900 focus:outline-none focus:border-[#FF6B00]"
                />
                <button
                  type="button"
                  onClick={addBranch}
                  className="px-3 py-2 bg-[#FF6B00] text-white text-xs font-semibold rounded-[10px] flex items-center gap-1"
                >
                  <Plus size={14} /> Add Branch
                </button>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {formData.branches.map((b) => (
                  <span key={b} className="bg-[#FFF9F3] border border-[#EFE6DD] px-3 py-1 rounded-full text-xs font-semibold text-gray-800 flex items-center gap-2">
                    {b}
                    <button type="button" onClick={() => removeBranch(b)} className="text-gray-400 hover:text-red-500">
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: LOCALIZATION & PREFERENCES */}
        {activeTab === 'localization' && (
          <div className="space-y-6">
            <h3 className="text-base font-bold text-gray-900 border-b border-[#EFE6DD] pb-3">
              Regional & Display Preferences
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-semibold text-gray-700 mb-1">Primary Ledger Currency</label>
                <select
                  value={formData.currency}
                  onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                  className="w-full bg-[#FFF9F3] border border-[#EFE6DD] rounded-[10px] p-2.5 text-xs font-semibold text-gray-900"
                >
                  <option value="EGP">Egyptian Pound (EGP / جنيه مصري)</option>
                  <option value="USD">US Dollar (USD)</option>
                  <option value="EUR">Euro (EUR)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Platform Interface Language</label>
                <select
                  value={formData.language}
                  onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                  className="w-full bg-[#FFF9F3] border border-[#EFE6DD] rounded-[10px] p-2.5 text-xs font-semibold text-gray-900"
                >
                  <option value="en">English (US/UK)</option>
                  <option value="ar">العربية (Arabic)</option>
                </select>
              </div>
            </div>

            <div className="pt-4 border-t border-[#EFE6DD] flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-gray-900">Dark Mode Visual Theme</h4>
                <p className="text-[11px] text-gray-500">Switch platform styling contrast mode</p>
              </div>
              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                className="px-4 py-2 rounded-[10px] border border-[#EFE6DD] bg-[#FFF9F3] hover:border-[#FF6B00] text-xs font-semibold flex items-center gap-2"
              >
                {darkMode ? <Sun size={16} className="text-[#D4AF37]" /> : <Moon size={16} />}
                <span>{darkMode ? "Disable Dark Mode" : "Enable Dark Mode"}</span>
              </button>
            </div>
          </div>
        )}

        {/* TAB 3: AUDIT ALERTS */}
        {activeTab === 'notifications' && (
          <div className="space-y-4 text-xs">
            <h3 className="text-base font-bold text-gray-900 border-b border-[#EFE6DD] pb-3">
              Automated Email & Audit Alerts
            </h3>

            <div className="space-y-3">
              <label className="flex items-center gap-3 p-3 bg-[#FFF9F3] border border-[#EFE6DD] rounded-[12px] cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 text-[#FF6B00] rounded" />
                <div>
                  <p className="font-bold text-gray-900">High Value Invoice Alerts (&gt; 500,000 EGP)</p>
                  <p className="text-[11px] text-gray-500">Instant notification when a major invoice is scanned</p>
                </div>
              </label>

              <label className="flex items-center gap-3 p-3 bg-[#FFF9F3] border border-[#EFE6DD] rounded-[12px] cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 text-[#FF6B00] rounded" />
                <div>
                  <p className="font-bold text-gray-900">Duplicate Submission Blocked Alerts</p>
                  <p className="text-[11px] text-gray-500">Notify Finance Manager if duplicate supplier receipt is detected</p>
                </div>
              </label>

              <label className="flex items-center gap-3 p-3 bg-[#FFF9F3] border border-[#EFE6DD] rounded-[12px] cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 text-[#FF6B00] rounded" />
                <div>
                  <p className="font-bold text-gray-900">Daily ETA Tax & Ledger Digest (مصلحة الضرائب)</p>
                  <p className="text-[11px] text-gray-500">Receive morning summary of approved invoices</p>
                </div>
              </label>
            </div>
          </div>
        )}

        {/* TAB 4: SECURITY & 2FA */}
        {activeTab === 'security' && (
          <div className="space-y-4 text-xs">
            <h3 className="text-base font-bold text-gray-900 border-b border-[#EFE6DD] pb-3">
              Enterprise Authentication & Two-Factor (2FA)
            </h3>

            <div className="p-4 bg-[#FFF9F3] border border-[#EFE6DD] rounded-[14px] flex items-center justify-between">
              <div>
                <p className="font-bold text-gray-900 flex items-center gap-2">
                  <Lock size={16} className="text-[#FF6B00]" /> Two-Factor Authentication (2FA)
                </p>
                <p className="text-[11px] text-gray-500 mt-0.5">Require TOTP authenticator app code on login</p>
              </div>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, twoFactorEnabled: !formData.twoFactorEnabled })}
                className={`px-4 py-1.5 rounded-full text-xs font-bold ${
                  formData.twoFactorEnabled ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-200 text-gray-600'
                }`}
              >
                {formData.twoFactorEnabled ? 'Enabled ✓' : 'Disabled'}
              </button>
            </div>
          </div>
        )}

        {/* TAB 5: ERP API KEYS */}
        {activeTab === 'api' && (
          <div className="space-y-4 text-xs">
            <h3 className="text-base font-bold text-gray-900 border-b border-[#EFE6DD] pb-3">
              SAP / Oracle / Odoo Middleware API Keys
            </h3>

            <div className="p-4 bg-gray-900 text-white rounded-[14px] space-y-2">
              <span className="text-[10px] text-[#D4AF37] uppercase font-bold tracking-wider">Production API Key</span>
              <div className="flex items-center justify-between bg-white/10 p-2.5 rounded-[10px] font-mono text-xs">
                <span className="truncate">{apiKeyGenerated}</span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(apiKeyGenerated);
                    setCopiedKey(true);
                    setTimeout(() => setCopiedKey(false), 2000);
                  }}
                  className="px-2.5 py-1 bg-[#FF6B00] text-white rounded-[6px] text-[10px] font-bold flex items-center gap-1 shrink-0"
                >
                  {copiedKey ? <Check size={12} /> : <Copy size={12} />}
                  <span>{copiedKey ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Save Button */}
        <div className="pt-4 border-t border-[#EFE6DD] flex justify-end">
          <button
            type="submit"
            className="px-6 py-2.5 bg-[#FF6B00] hover:bg-[#E56000] text-white font-bold text-xs rounded-[12px] shadow-md shadow-[#FF6B00]/25 flex items-center gap-2 transition-all"
          >
            <Save size={16} />
            <span>Save Company Preferences</span>
          </button>
        </div>

      </form>

    </div>
  );
};
