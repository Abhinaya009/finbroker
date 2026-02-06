/**
 * ApplicationsList - Displays table of applications with actions
 */

import { Eye, Check, X, AlertCircle } from 'lucide-react';
import { useApplications } from '../../context/ApplicationsContext';
import { getStatusColor, formatStatus, formatType } from '../../data/applicationsData';

const ApplicationsList = ({ onSelectApplication }) => {
  const { filteredApplications } = useApplications();

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (filteredApplications.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">
        <AlertCircle size={48} className="mx-auto text-slate-300 mb-4" />
        <p className="text-slate-600 font-medium">No applications found</p>
        <p className="text-slate-500 text-sm mt-1">Try adjusting your filters or search criteria</p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="text-left text-xs font-bold text-slate-700 uppercase tracking-wider px-6 py-4">
                Application ID
              </th>
              <th className="text-left text-xs font-bold text-slate-700 uppercase tracking-wider px-6 py-4">
                User Name
              </th>
              <th className="text-left text-xs font-bold text-slate-700 uppercase tracking-wider px-6 py-4">
                Submitted Date
              </th>
              <th className="text-left text-xs font-bold text-slate-700 uppercase tracking-wider px-6 py-4">
                Type
              </th>
              <th className="text-left text-xs font-bold text-slate-700 uppercase tracking-wider px-6 py-4">
                Status
              </th>
              <th className="text-left text-xs font-bold text-slate-700 uppercase tracking-wider px-6 py-4">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredApplications.map((application) => (
              <tr key={application.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-semibold text-slate-900">{application.id}</td>
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <p className="font-medium text-slate-900">{application.userName}</p>
                    <p className="text-xs text-slate-500">{application.userEmail}</p>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-700">
                  {formatDate(application.submittedDate)}
                </td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-medium">
                    {formatType(application.type)}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(application.status)}`}>
                    {formatStatus(application.status)}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => onSelectApplication(application.id)}
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-indigo-100 text-indigo-700 hover:bg-indigo-200 rounded-lg text-xs font-medium transition-colors"
                  >
                    <Eye size={14} />
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary */}
      <div className="px-6 py-4 bg-slate-50 border-t border-slate-200">
        <p className="text-sm text-slate-600">
          Showing <span className="font-semibold">{filteredApplications.length}</span> applications
        </p>
      </div>
    </div>
  );
};

export default ApplicationsList;
