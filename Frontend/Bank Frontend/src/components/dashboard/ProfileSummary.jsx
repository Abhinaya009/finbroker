import ProgressBar from '../common/ProgressBar';

const ProfileSummary = ({ user }) => {
  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-4">
        <div className="h-14 w-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center text-lg font-semibold">
          {user.name
            .split(' ')
            .map((part) => part[0])
            .join('')}
        </div>
        <div>
          <p className="text-lg font-semibold text-slate-900">{user.name}</p>
          <p className="text-xs text-slate-500">Member since {user.memberSince}</p>
          <p className="text-xs text-slate-500">{user.location}</p>
        </div>
      </div>
      <div className="mt-6">
        <div className="flex items-center justify-between text-xs text-slate-500 font-semibold">
          <span>Profile completion</span>
          <span>{user.profileCompletion}%</span>
        </div>
        <div className="mt-2">
          <ProgressBar value={user.profileCompletion} />
        </div>
      </div>
      <button className="mt-6 w-full rounded-2xl border border-slate-200 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
        Manage Profile
      </button>
    </div>
  );
};

export default ProfileSummary;
