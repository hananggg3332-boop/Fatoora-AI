import React, { useState } from 'react';
import { 
  Users, 
  UserPlus, 
  ShieldCheck, 
  Lock, 
  Check, 
  X, 
  MoreVertical, 
  Mail, 
  Building2,
  Clock,
  Activity,
  AlertCircle
} from 'lucide-react';
import { User, UserRole, ActivityLog } from '../../types';

interface TeamPageProps {
  users: User[];
  activityLogs: ActivityLog[];
  onInviteUser: (name: string, email: string, role: UserRole, department: string) => void;
  onToggleUserStatus: (userId: string) => void;
  currentUserRole: UserRole;
}

export const TeamPage: React.FC<TeamPageProps> = ({
  users,
  activityLogs,
  onInviteUser,
  onToggleUserStatus,
  currentUserRole
}) => {
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showPermissionsMatrix, setShowPermissionsMatrix] = useState(false);
  
  // Invite Form
  const [inviteName, setInviteName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<UserRole>('Accountant');
  const [inviteDept, setInviteDept] = useState('Accounts Payable');

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inviteName && inviteEmail) {
      onInviteUser(inviteName, inviteEmail, inviteRole, inviteDept);
      setInviteName('');
      setInviteEmail('');
      setShowInviteModal(false);
    }
  };

  // Matrix of role capabilities
  const permissionsMatrix = [
    { permission: 'Upload & Process Invoices', owner: true, admin: true, manager: true, accountant: true, reviewer: true },
    { permission: 'Edit Extracted OCR Fields', owner: true, admin: true, manager: true, accountant: true, reviewer: true },
    { permission: 'Modify Cost Center Splits', owner: true, admin: true, manager: true, accountant: true, reviewer: false },
    { permission: 'Approve & Post to Ledger', owner: true, admin: false, manager: true, accountant: false, reviewer: false },
    { permission: 'Reject Invoices', owner: true, admin: true, manager: true, accountant: true, reviewer: true },
    { permission: 'Export ETA & Tax Audit Reports', owner: true, admin: true, manager: true, accountant: true, reviewer: false },
    { permission: 'Manage Team & Roles', owner: true, admin: true, manager: false, accountant: false, reviewer: false },
    { permission: 'Billing & Subscription Settings', owner: true, admin: false, manager: false, accountant: false, reviewer: false },
  ];

  return (
    <div className="space-[#FFF9F3] p-4 md:p-6 space-y-6 max-w-7xl mx-auto font-sans">
      
      {/* Header */}
      <div className="bg-white border border-[#EFE6DD] rounded-[16px] p-6 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#FF6B00]/10 text-[#FF6B00] text-xs font-bold uppercase tracking-wider">
              Company Access & Governance
            </span>
            <span className="text-xs text-gray-400">Enterprise Security</span>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mt-1">
            Team Member Management & Role Access
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Manage employees, assign granular accounting permissions, and inspect real-time audit activity logs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setShowPermissionsMatrix(!showPermissionsMatrix)}
            className="px-3.5 py-2 rounded-[10px] bg-[#FFF9F3] border border-[#EFE6DD] hover:border-[#FF6B00] text-gray-800 text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <ShieldCheck size={16} className="text-[#D4AF37]" />
            <span>{showPermissionsMatrix ? "Hide Matrix" : "View Permissions Matrix"}</span>
          </button>

          <button
            onClick={() => setShowInviteModal(true)}
            className="px-4 py-2 rounded-[10px] bg-[#FF6B00] hover:bg-[#E56000] text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <UserPlus size={16} />
            <span>Invite Employee</span>
          </button>
        </div>
      </div>

      {/* Optional Role Permissions Matrix Accordion/Card */}
      {showPermissionsMatrix && (
        <div className="bg-white border border-[#EFE6DD] rounded-[16px] p-5 shadow-xs animate-fade-in space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-gray-100">
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
              <Lock size={16} className="text-[#FF6B00]" /> Role Permissions Governance Matrix
            </h3>
            <span className="text-xs text-gray-400 font-medium">RBAC Security Standard</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FFF9F3] text-gray-700 font-bold border-b border-[#EFE6DD]">
                <tr>
                  <th className="py-2.5 px-3">Permission Scope</th>
                  <th className="py-2.5 px-3 text-center">Owner</th>
                  <th className="py-2.5 px-3 text-center">Admin</th>
                  <th className="py-2.5 px-3 text-center">Finance Mgr</th>
                  <th className="py-2.5 px-3 text-center">Accountant</th>
                  <th className="py-2.5 px-3 text-center">Reviewer</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {permissionsMatrix.map((item, idx) => (
                  <tr key={idx} className="hover:bg-[#FFF9F3]/60">
                    <td className="py-2.5 px-3 font-medium text-gray-800">{item.permission}</td>
                    <td className="py-2.5 px-3 text-center">{item.owner ? <Check size={16} className="mx-auto text-emerald-600" /> : <X size={16} className="mx-auto text-gray-300" />}</td>
                    <td className="py-2.5 px-3 text-center">{item.admin ? <Check size={16} className="mx-auto text-emerald-600" /> : <X size={16} className="mx-auto text-gray-300" />}</td>
                    <td className="py-2.5 px-3 text-center">{item.manager ? <Check size={16} className="mx-auto text-emerald-600" /> : <X size={16} className="mx-auto text-gray-300" />}</td>
                    <td className="py-2.5 px-3 text-center">{item.accountant ? <Check size={16} className="mx-auto text-emerald-600" /> : <X size={16} className="mx-auto text-gray-300" />}</td>
                    <td className="py-2.5 px-3 text-center">{item.reviewer ? <Check size={16} className="mx-auto text-emerald-600" /> : <X size={16} className="mx-auto text-gray-300" />}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Employee List Table */}
      <div className="bg-white border border-[#EFE6DD] rounded-[16px] shadow-xs overflow-hidden">
        <div className="p-5 border-b border-[#EFE6DD] flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-gray-900">Active Company Users ({users.length})</h3>
            <p className="text-xs text-gray-500">Employees assigned access credentials</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FFF9F3] text-gray-600 border-b border-[#EFE6DD] font-semibold uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-3 px-4">User</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">Department</th>
                <th className="py-3 px-4">Joined Date</th>
                <th className="py-3 px-4">Last Active</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE6DD]/60">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-[#FFF9F3]/60 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <img src={u.avatar} alt={u.name} className="w-8 h-8 rounded-full object-cover ring-2 ring-[#FF6B00]/20" />
                      <div>
                        <p className="font-bold text-gray-900">{u.name}</p>
                        <p className="text-[10px] text-gray-500">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-bold px-2.5 py-0.5 rounded-full text-[10px] bg-[#D4AF37]/15 text-amber-900">
                      {u.role}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-600">{u.department}</td>
                  <td className="py-3 px-4 text-gray-500">{u.joinedDate}</td>
                  <td className="py-3 px-4 text-gray-500">{u.lastActive}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      u.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'
                    }`}>
                      {u.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => onToggleUserStatus(u.id)}
                      className={`px-3 py-1 rounded-[8px] text-xs font-semibold transition-colors ${
                        u.status === 'active'
                          ? 'bg-red-50 hover:bg-red-100 text-red-600'
                          : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-600'
                      }`}
                    >
                      {u.status === 'active' ? 'Deactivate' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Real-time Audit Activity Log */}
      <div className="bg-white border border-[#EFE6DD] rounded-[16px] p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-[#EFE6DD] pb-3">
          <div className="flex items-center gap-2">
            <Activity size={18} className="text-[#FF6B00]" />
            <h3 className="text-sm font-bold text-gray-900">Real-Time Audit Activity Logs</h3>
          </div>
          <span className="text-xs text-gray-400 font-medium">SOX & ETA Audit Trail (مصلحة الضرائب)</span>
        </div>

        <div className="space-y-3">
          {activityLogs.map((log) => (
            <div key={log.id} className="p-3 bg-[#FFF9F3] border border-[#EFE6DD] rounded-[12px] flex items-start justify-between gap-3 text-xs">
              <div className="flex items-start gap-2.5">
                <Clock size={15} className="text-gray-400 shrink-0 mt-0.5" />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-gray-900">{log.user}</span>
                    <span className="text-[10px] bg-[#FF6B00]/10 text-[#FF6B00] font-bold px-2 py-0.2 rounded">
                      {log.role}
                    </span>
                    <span className="text-[10px] font-semibold text-gray-400">• {log.action}</span>
                  </div>
                  <p className="text-[#1F2937] mt-0.5">{log.details}</p>
                </div>
              </div>
              <span className="text-[10px] text-gray-400 whitespace-nowrap shrink-0">{log.timestamp}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Invite Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white border border-[#EFE6DD] rounded-[20px] max-w-md w-full p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
              <UserPlus className="text-[#FF6B00]" size={20} /> Invite New Team Member
            </h3>

            <form onSubmit={handleInviteSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                  placeholder="e.g., Layla Al-Harthy"
                  className="w-full bg-[#FFF9F3] border border-[#EFE6DD] rounded-[10px] p-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#FF6B00]"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">Work Email</label>
                <input
                  type="email"
                  required
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="layla.h@almadinagroup.com"
                  className="w-full bg-[#FFF9F3] border border-[#EFE6DD] rounded-[10px] p-2.5 text-xs text-gray-900 focus:outline-none focus:border-[#FF6B00]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Assigned Role</label>
                  <select
                    value={inviteRole}
                    onChange={(e) => setInviteRole(e.target.value as UserRole)}
                    className="w-full bg-[#FFF9F3] border border-[#EFE6DD] rounded-[10px] p-2 text-xs font-semibold text-gray-900"
                  >
                    <option value="Admin">Admin</option>
                    <option value="Finance Manager">Finance Manager</option>
                    <option value="Accountant">Accountant</option>
                    <option value="Reviewer">Reviewer</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">Department</label>
                  <input
                    type="text"
                    value={inviteDept}
                    onChange={(e) => setInviteDept(e.target.value)}
                    className="w-full bg-[#FFF9F3] border border-[#EFE6DD] rounded-[10px] p-2.5 text-xs text-gray-900"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowInviteModal(false)}
                  className="px-4 py-2 rounded-[10px] bg-gray-100 text-gray-700 text-xs font-semibold hover:bg-gray-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-[10px] bg-[#FF6B00] text-white text-xs font-bold hover:bg-[#E56000] shadow-md"
                >
                  Send Invitation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
