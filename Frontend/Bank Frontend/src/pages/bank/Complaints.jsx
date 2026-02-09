import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import BankAppShell from '../../components/layout/BankAppShell';
import { AlertCircle, CheckCircle, MessageSquare, Search } from 'lucide-react';

const mockComplaints = [
  {
    id: 'CMP-2026-001',
    serviceName: 'Personal Loan - Instant',
    category: 'Loan',
    subject: 'Unauthorized transaction of ₹25,000',
    description: 'Customer reported unauthorized debit from savings account.',
    status: 'OPEN',
    createdAt: '2026-02-05T08:30:00Z',
    bankResponse: '',
  },
  {
    id: 'CMP-2026-002',
    serviceName: 'Home Loan - Premium',
    category: 'Loan',
    subject: 'Loan disbursement delayed by 10 days',
    description: 'Home loan approved but amount not credited.',
    status: 'IN_PROGRESS',
    createdAt: '2026-02-04T14:20:00Z',
    bankResponse: '',
  },
  {
    id: 'CMP-2026-003',
    serviceName: 'Fixed Deposit',
    category: 'Investment',
    subject: 'Wrong interest rate applied on FD',
    description: 'Fixed deposit interest calculation mismatch reported by customer.',
    status: 'RESOLVED',
    createdAt: '2026-02-03T11:00:00Z',
    resolvedAt: '2026-02-04T10:15:00Z',
    bankResponse: 'Reviewed the FD rate and credited the differential interest on 2026-02-04.',
  },
];

const STATUS_CONFIG = {
  OPEN: { label: 'Open', color: 'text-slate-700 bg-slate-100' },
  IN_PROGRESS: { label: 'In Progress', color: 'text-blue-700 bg-blue-100' },
  RESOLVED: { label: 'Resolved', color: 'text-emerald-700 bg-emerald-100' },
};

const Complaints = () => {
  const [searchParams] = useSearchParams();
  const initialComplaintId = searchParams.get('id');

  const [complaints, setComplaints] = useState(mockComplaints);
  const [selectedId, setSelectedId] = useState(initialComplaintId || mockComplaints[0]?.id || null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [responseText, setResponseText] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Handle URL navigation
  useEffect(() => {
    const idParam = searchParams.get('id');
    if (idParam) {
      const found = mockComplaints.find(c => c.id === idParam);
      if (found) {
        setSelectedId(found.id);
        setResponseText(found.bankResponse || '');
        setSuccessMessage('');
      }
    }
  }, [searchParams]);

  const selectedComplaint = complaints.find((c) => c.id === selectedId);

  const filteredComplaints = useMemo(() => {
    return complaints.filter((complaint) => {
      const matchesSearch =
        complaint.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        complaint.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
        complaint.serviceName.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus = statusFilter === 'ALL' || complaint.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [complaints, searchTerm, statusFilter]);

  const handleSelectComplaint = (complaint) => {
    setSelectedId(complaint.id);
    setResponseText(complaint.bankResponse || '');
    setSuccessMessage('');
  };

  const handleResolve = () => {
    // If response is empty, use a default message
    const finalResponse = responseText.trim() || 'Resolved by bank agent.';

    setComplaints((prev) =>
      prev.map((complaint) =>
        complaint.id === selectedId
          ? {
              ...complaint,
              status: 'RESOLVED',
              bankResponse: finalResponse,
              resolvedAt: new Date().toISOString(),
            }
          : complaint,
      ),
    );

    if (!responseText.trim()) {
      setResponseText(finalResponse);
    }

    setSuccessMessage('Complaint resolved successfully.');
  };

  const canRespond = selectedComplaint && selectedComplaint.status !== 'RESOLVED';

  return (
    <BankAppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Complaint Management</h1>
          <p className="text-sm text-slate-500 mt-2">
            Users and banks interact directly through the platform. Admin is monitoring-only for compliance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Complaint List */}
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search complaints"
                  className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="ALL">All Status</option>
                <option value="OPEN">Open</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="RESOLVED">Resolved</option>
              </select>
            </div>

            <div className="space-y-3">
              {filteredComplaints.map((complaint) => (
                <button
                  key={complaint.id}
                  onClick={() => handleSelectComplaint(complaint)}
                  className={`w-full text-left bg-white border rounded-2xl p-4 shadow-sm transition hover:border-indigo-300 ${
                    complaint.id === selectedId ? 'border-indigo-500 ring-2 ring-indigo-100' : 'border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs font-semibold text-slate-500">{complaint.id}</p>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${STATUS_CONFIG[complaint.status].color}`}>
                      {STATUS_CONFIG[complaint.status].label}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-900 mb-1">{complaint.subject}</p>
                  <p className="text-xs text-slate-500">{complaint.serviceName}</p>
                </button>
              ))}
              {filteredComplaints.length === 0 && (
                <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center text-sm text-slate-500">
                  No complaints found.
                </div>
              )}
            </div>
          </div>

          {/* Complaint Detail */}
          <div className="lg:col-span-2">
            {selectedComplaint ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 uppercase">Complaint ID</p>
                    <h2 className="text-2xl font-bold text-slate-900 mt-1">{selectedComplaint.id}</h2>
                    <p className="text-sm text-slate-500 mt-2">
                      Created {new Date(selectedComplaint.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${STATUS_CONFIG[selectedComplaint.status].color}`}>
                    {STATUS_CONFIG[selectedComplaint.status].label}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                    <p className="text-xs text-slate-500 font-semibold uppercase">Service Name</p>
                    <p className="text-sm font-semibold text-slate-900 mt-1">{selectedComplaint.serviceName}</p>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                    <p className="text-xs text-slate-500 font-semibold uppercase">Category</p>
                    <p className="text-sm font-semibold text-slate-900 mt-1">{selectedComplaint.category}</p>
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                  <p className="text-xs text-slate-500 font-semibold uppercase">Subject</p>
                  <p className="text-sm font-semibold text-slate-900 mt-1">{selectedComplaint.subject}</p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                  <p className="text-xs text-slate-500 font-semibold uppercase">Description</p>
                  <p className="text-sm text-slate-700 mt-1">{selectedComplaint.description}</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Resolution / Bank Response
                  </label>
                  <textarea
                    rows={5}
                    value={canRespond ? responseText : selectedComplaint.bankResponse}
                    onChange={(e) => setResponseText(e.target.value)}
                    disabled={!canRespond}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-slate-100"
                    placeholder="Provide a single final response for the customer"
                  />
                  {!canRespond && (
                    <p className="text-xs text-slate-500 mt-2">Resolved complaints are immutable.</p>
                  )}
                </div>

                {successMessage && (
                  <div className="flex items-start gap-2 bg-emerald-50 border border-emerald-200 rounded-xl p-3">
                    <CheckCircle size={18} className="text-emerald-600 mt-0.5" />
                    <p className="text-sm font-semibold text-emerald-700">{successMessage}</p>
                  </div>
                )}

                {canRespond && (
                  <button
                    onClick={handleResolve}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition"
                  >
                    <MessageSquare size={16} /> Resolve Complaint
                  </button>
                )}
              </div>
            ) : (
              <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">
                <AlertCircle size={32} className="mx-auto text-slate-400 mb-3" />
                <p className="text-slate-600">Select a complaint to view details.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </BankAppShell>
  );
};

export default Complaints;
