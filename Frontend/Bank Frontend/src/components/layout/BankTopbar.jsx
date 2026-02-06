import { Bell } from 'lucide-react';
import UserProfileDropdown from '../common/UserProfileDropdown';
import NotificationDropdown from '../common/NotificationDropdown';

const BankTopbar = ({ bank }) => {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Partner Overview</h1>
        <p className="text-sm text-slate-500 mt-2">
          {bank?.name || 'Bank Name'}
        </p>
        <p className="text-xs text-slate-400 mt-1">Last audit: {bank?.lastAudit}</p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <NotificationDropdown />
        <UserProfileDropdown />
      </div>
    </div>
  );
};

export default BankTopbar;
