/**
 * ConfirmDeactivateModal - Confirmation modal for deactivating/archiving services
 */

import { AlertTriangle, Archive, CheckCircle, X } from 'lucide-react';

const ConfirmDeactivateModal = ({ isOpen, onClose, onConfirm, service, action = 'deactivate' }) => {
  if (!isOpen || !service) return null;

  const isDeactivating = action === 'deactivate';
  const isReactivating = action === 'reactivate';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden">
        {/* Header */}
        <div className={`px-8 py-6 ${isDeactivating ? 'bg-gradient-to-r from-red-600 to-red-700' : 'bg-gradient-to-r from-green-600 to-green-700'}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {isDeactivating ? (
                <div className="h-12 w-12 rounded-2xl bg-white/20 flex items-center justify-center">
                  <Archive size={24} className="text-white" />
                </div>
              ) : (
                <div className="h-12 w-12 rounded-2xl bg-white/20 flex items-center justify-center">
                  <CheckCircle size={24} className="text-white" />
                </div>
              )}
              <div>
                <h2 className="text-2xl font-bold text-white">
                  {isDeactivating ? 'Deactivate Service' : 'Reactivate Service'}
                </h2>
                <p className="text-white/80 text-sm mt-1">
                  {isDeactivating ? 'Archive and stop new onboarding' : 'Restore service to active status'}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-xl transition-colors"
            >
              <X size={20} className="text-white" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="px-8 py-6">
          {/* Service Info */}
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 mb-6">
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <p className="text-xs text-slate-500 font-medium mb-1">Service to {isDeactivating ? 'deactivate' : 'reactivate'}</p>
                <p className="text-lg font-bold text-slate-900">{service.serviceName}</p>
                <p className="text-sm text-slate-600 mt-1">ID: {service.id}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500 font-medium mb-1">Current Users</p>
                <p className="text-2xl font-bold text-slate-900">{service.adoptionUsers.toLocaleString()}</p>
              </div>
            </div>
          </div>

          {/* Warning/Info Box */}
          {isDeactivating ? (
            <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-5 mb-6">
              <div className="flex gap-3">
                <AlertTriangle size={20} className="text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-amber-900 mb-2">What happens when you deactivate?</h3>
                  <ul className="space-y-2 text-sm text-amber-800">
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 mt-1">•</span>
                      <span><strong>No new onboarding:</strong> New users cannot apply for this service</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 mt-1">•</span>
                      <span><strong>Existing users protected:</strong> All {service.adoptionUsers.toLocaleString()} current users retain access</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 mt-1">•</span>
                      <span><strong>Data preserved:</strong> All service data, metrics, and history remain intact</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-amber-600 mt-1">•</span>
                      <span><strong>Reversible action:</strong> You can reactivate this service anytime</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-5 mb-6">
              <div className="flex gap-3">
                <CheckCircle size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-green-900 mb-2">Reactivating this service will:</h3>
                  <ul className="space-y-2 text-sm text-green-800">
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">•</span>
                      <span><strong>Open new onboarding:</strong> New users can apply again</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">•</span>
                      <span><strong>Restore visibility:</strong> Service appears in active listings</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-600 mt-1">•</span>
                      <span><strong>All data intact:</strong> Historical data and metrics preserved</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Audit Information */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
            <div className="flex items-start gap-2">
              <div className="h-5 w-5 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs font-bold">i</span>
              </div>
              <div className="text-xs text-blue-800">
                <strong>Audit & Safety:</strong> This action is logged with timestamp, user ID, and reason. 
                {isDeactivating ? ' The service status changes to "Inactive" and can be reversed at any time.' : ' The service status changes back to "Live".'}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-6 py-3 border-2 border-slate-300 text-slate-700 rounded-xl font-semibold hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                onConfirm();
                onClose();
              }}
              className={`flex-1 px-6 py-3 rounded-xl font-semibold transition-all shadow-lg flex items-center justify-center gap-2 ${
                isDeactivating
                  ? 'bg-red-600 text-white hover:bg-red-700 shadow-red-500/30'
                  : 'bg-green-600 text-white hover:bg-green-700 shadow-green-500/30'
              }`}
            >
              {isDeactivating ? (
                <>
                  <Archive size={18} />
                  Deactivate Service
                </>
              ) : (
                <>
                  <CheckCircle size={18} />
                  Reactivate Service
                </>
              )}
            </button>
          </div>

          {/* Fine Print */}
          <p className="text-center text-xs text-slate-500 mt-4">
            This action is reversible and all data will be preserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDeactivateModal;
