import { useState } from 'react';
import BankAppShell from '../../components/layout/BankAppShell';
import {
  AlertTriangle,
  Clock,
  User,
  MessageSquare,
  Send,
  ArrowUpCircle,
  CheckCircle,
  XCircle,
  Filter,
  Search,
  Download,
} from 'lucide-react';

// Mock complaints data with SLA tracking
const mockComplaints = [
  {
    id: 'CMP-2026-001',
    customerId: 'CUST-89234',
    customerName: 'Rajesh Kumar',
    subject: 'Unauthorized transaction of ₹25,000',
    category: 'Fraud & Security',
    priority: 'CRITICAL',
    status: 'OPEN',
    assignedTo: 'Priya Sharma',
    createdAt: '2026-02-05T08:30:00Z',
    slaDeadline: '2026-02-05T20:30:00Z', // 12 hours
    hoursRemaining: 2.5,
    responseTime: null,
    description: 'Customer reported unauthorized debit from savings account',
  },
  {
    id: 'CMP-2026-002',
    customerId: 'CUST-76543',
    customerName: 'Anita Desai',
    subject: 'Loan disbursement delayed by 10 days',
    category: 'Loan Services',
    priority: 'HIGH',
    status: 'IN_PROGRESS',
    assignedTo: 'Amit Patel',
    createdAt: '2026-02-04T14:20:00Z',
    slaDeadline: '2026-02-06T14:20:00Z', // 48 hours
    hoursRemaining: 18.3,
    responseTime: '1.5 hours',
    description: 'Home loan approved but amount not credited',
  },
  {
    id: 'CMP-2026-003',
    customerId: 'CUST-45321',
    customerName: 'Vikram Singh',
    subject: 'Wrong interest rate applied on FD',
    category: 'Deposit Services',
    priority: 'MEDIUM',
    status: 'PENDING_CUSTOMER',
    assignedTo: 'Sneha Reddy',
    createdAt: '2026-02-03T11:00:00Z',
    slaDeadline: '2026-02-08T11:00:00Z', // 5 days
    hoursRemaining: 89,
    responseTime: '45 minutes',
    description: 'Fixed deposit interest calculation mismatch',
  },
  {
    id: 'CMP-2026-004',
    customerId: 'CUST-92341',
    customerName: 'Meera Iyer',
    subject: 'Mobile banking app login failure',
    category: 'Digital Banking',
    priority: 'LOW',
    status: 'IN_PROGRESS',
    assignedTo: 'Rahul Verma',
    createdAt: '2026-02-02T16:45:00Z',
    slaDeadline: '2026-02-09T16:45:00Z', // 7 days
    hoursRemaining: 142,
    responseTime: '2 hours',
    description: 'Cannot access mobile banking despite correct credentials',
  },
  {
    id: 'CMP-2026-005',
    customerId: 'CUST-34567',
    customerName: 'Suresh Gupta',
    subject: 'ATM withdrawal not credited',
    category: 'Card Services',
    priority: 'HIGH',
    status: 'ESCALATED',
    assignedTo: 'Kavita Nair',
    createdAt: '2026-02-05T06:00:00Z',
    slaDeadline: '2026-02-06T06:00:00Z', // 24 hours
    hoursRemaining: 12,
    responseTime: '30 minutes',
    description: 'ATM debit of ₹10,000 but cash not dispensed',
  },
  {
    id: 'CMP-2026-006',
    customerId: 'CUST-78901',
    customerName: 'Deepa Menon',
    subject: 'Incorrect SMS charges applied',
    category: 'Account Services',
    priority: 'LOW',
    status: 'RESOLVED',
    assignedTo: 'Ravi Kumar',
    createdAt: '2026-02-01T09:30:00Z',
    slaDeadline: '2026-02-08T09:30:00Z',
    hoursRemaining: null,
    responseTime: '15 minutes',
    resolvedAt: '2026-02-03T14:20:00Z',
    description: 'Charged for SMS alerts after opting out',
  },
];

// Priority configuration
const PRIORITY_CONFIG = {
  CRITICAL: {
    label: 'Critical',
    color: 'bg-red-100 text-red-700 border-red-200',
    dotColor: 'bg-red-500',
  },
  HIGH: {
    label: 'High',
    color: 'bg-orange-100 text-orange-700 border-orange-200',
    dotColor: 'bg-orange-500',
  },
  MEDIUM: {
    label: 'Medium',
    color: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    dotColor: 'bg-yellow-500',
  },
  LOW: {
    label: 'Low',
    color: 'bg-blue-100 text-blue-700 border-blue-200',
    dotColor: 'bg-blue-500',
  },
};

// Status configuration
const STATUS_CONFIG = {
  OPEN: { label: 'Open', color: 'text-slate-700', icon: MessageSquare },
  IN_PROGRESS: { label: 'In Progress', color: 'text-blue-600', icon: Clock },
  PENDING_CUSTOMER: { label: 'Pending Customer', color: 'text-amber-600', icon: User },
  ESCALATED: { label: 'Escalated', color: 'text-red-600', icon: ArrowUpCircle },
  RESOLVED: { label: 'Resolved', color: 'text-green-600', icon: CheckCircle },
};

// Calculate SLA progress percentage and color
const getSLAProgress = (hoursRemaining, priority) => {
  if (!hoursRemaining) return { percentage: 100, color: 'bg-green-500' };

  let totalHours;
  switch (priority) {
    case 'CRITICAL':
      totalHours = 12;
      break;
    case 'HIGH':
      totalHours = 48;
      break;
    case 'MEDIUM':
      totalHours = 120;
      break;
    case 'LOW':
      totalHours = 168;
      break;
    default:
      totalHours = 48;
  }

  const percentage = (hoursRemaining / totalHours) * 100;

  if (percentage <= 20) return { percentage, color: 'bg-red-500' };
  if (percentage <= 40) return { percentage, color: 'bg-orange-500' };
  if (percentage <= 60) return { percentage, color: 'bg-yellow-500' };
  return { percentage, color: 'bg-green-500' };
};

// Format hours to readable time
const formatTimeRemaining = (hours) => {
  if (!hours) return 'Expired';
  if (hours < 1) return `${Math.floor(hours * 60)} min`;
  if (hours < 24) return `${Math.floor(hours)} hrs`;
  return `${Math.floor(hours / 24)} days`;
};

const Complaints = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [filterPriority, setFilterPriority] = useState('ALL');

  // Calculate urgent complaints (SLA < 20%)
  const urgentComplaints = mockComplaints.filter((c) => {
    if (!c.hoursRemaining || c.status === 'RESOLVED') return false;
    const { percentage } = getSLAProgress(c.hoursRemaining, c.priority);
    return percentage <= 20;
  });

  // Filter complaints
  const filteredComplaints = mockComplaints.filter((complaint) => {
    const matchesSearch =
      complaint.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      complaint.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      complaint.subject.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = filterStatus === 'ALL' || complaint.status === filterStatus;
    const matchesPriority = filterPriority === 'ALL' || complaint.priority === filterPriority;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  const handleQuickAction = (action, complaintId) => {
    console.log(`Action: ${action} on complaint ${complaintId}`);
    // Add your action handlers here
  };

  return (
    <BankAppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
              Complaints Management
            </h1>
            <p className="text-sm text-slate-500 mt-2">
              Track and resolve customer complaints with SLA monitoring
            </p>
          </div>
          <button className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
            <Download size={18} />
            Export Report
          </button>
        </div>

        {/* Urgency Alert Banner */}
        {urgentComplaints.length > 0 && (
          <div className="bg-red-50 border-l-4 border-red-500 rounded-xl p-5 flex items-start gap-4 shadow-sm">
            <div className="flex-shrink-0 mt-0.5">
              <AlertTriangle className="text-red-600" size={24} />
            </div>
            <div className="flex-1">
              <h3 className="text-base font-bold text-red-900">
                ⚠️ {urgentComplaints.length} complaint{urgentComplaints.length > 1 ? 's' : ''} near
                SLA breach
              </h3>
              <p className="text-sm text-red-700 mt-1">
                Immediate action required to prevent SLA violations. Review and assign priority
                resolution.
              </p>
              <div className="flex flex-wrap gap-2 mt-3">
                {urgentComplaints.map((c) => (
                  <span
                    key={c.id}
                    className="inline-flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg text-xs font-semibold text-red-700 border border-red-200"
                  >
                    {c.id} · {formatTimeRemaining(c.hoursRemaining)} left
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              label: 'Open',
              value: mockComplaints.filter((c) => c.status === 'OPEN').length,
              color: 'text-slate-700',
              bg: 'bg-slate-50',
            },
            {
              label: 'In Progress',
              value: mockComplaints.filter((c) => c.status === 'IN_PROGRESS').length,
              color: 'text-blue-700',
              bg: 'bg-blue-50',
            },
            {
              label: 'SLA Breach Risk',
              value: urgentComplaints.length,
              color: 'text-red-700',
              bg: 'bg-red-50',
            },
            {
              label: 'Resolved Today',
              value: mockComplaints.filter((c) => c.status === 'RESOLVED').length,
              color: 'text-green-700',
              bg: 'bg-green-50',
            },
          ].map((stat, idx) => (
            <div
              key={idx}
              className={`${stat.bg} border border-slate-200 rounded-2xl p-5 shadow-sm`}
            >
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                {stat.label}
              </p>
              <p className={`text-3xl font-bold ${stat.color} mt-2`}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Filters & Search */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search by ID, customer name, or subject..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            {/* Status Filter */}
            <div className="relative min-w-[200px]">
              <Filter
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                size={18}
              />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 appearance-none bg-white cursor-pointer"
              >
                <option value="ALL">All Status</option>
                <option value="OPEN">Open</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="PENDING_CUSTOMER">Pending Customer</option>
                <option value="ESCALATED">Escalated</option>
                <option value="RESOLVED">Resolved</option>
              </select>
            </div>

            {/* Priority Filter */}
            <div className="relative min-w-[180px]">
              <select
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value)}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 appearance-none bg-white cursor-pointer"
              >
                <option value="ALL">All Priorities</option>
                <option value="CRITICAL">Critical</option>
                <option value="HIGH">High</option>
                <option value="MEDIUM">Medium</option>
                <option value="LOW">Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Complaints Table */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="text-left text-xs font-bold text-slate-700 uppercase tracking-wider px-6 py-4">
                    Complaint ID
                  </th>
                  <th className="text-left text-xs font-bold text-slate-700 uppercase tracking-wider px-6 py-4">
                    Customer
                  </th>
                  <th className="text-left text-xs font-bold text-slate-700 uppercase tracking-wider px-6 py-4">
                    Subject
                  </th>
                  <th className="text-left text-xs font-bold text-slate-700 uppercase tracking-wider px-6 py-4">
                    Priority
                  </th>
                  <th className="text-left text-xs font-bold text-slate-700 uppercase tracking-wider px-6 py-4">
                    Status
                  </th>
                  <th className="text-left text-xs font-bold text-slate-700 uppercase tracking-wider px-6 py-4">
                    SLA Countdown
                  </th>
                  <th className="text-left text-xs font-bold text-slate-700 uppercase tracking-wider px-6 py-4">
                    Assigned To
                  </th>
                  <th className="text-left text-xs font-bold text-slate-700 uppercase tracking-wider px-6 py-4">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredComplaints.map((complaint) => {
                  const priorityConfig = PRIORITY_CONFIG[complaint.priority];
                  const statusConfig = STATUS_CONFIG[complaint.status];
                  const slaProgress = getSLAProgress(complaint.hoursRemaining, complaint.priority);
                  const StatusIcon = statusConfig.icon;

                  return (
                    <tr key={complaint.id} className="hover:bg-slate-50 transition-colors">
                      {/* Complaint ID */}
                      <td className="px-6 py-4">
                        <div className="font-semibold text-sm text-slate-900">{complaint.id}</div>
                        <div className="text-xs text-slate-500 mt-0.5">{complaint.category}</div>
                      </td>

                      {/* Customer */}
                      <td className="px-6 py-4">
                        <div className="font-medium text-sm text-slate-900">
                          {complaint.customerName}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">{complaint.customerId}</div>
                      </td>

                      {/* Subject */}
                      <td className="px-6 py-4 max-w-xs">
                        <div className="font-medium text-sm text-slate-900 truncate">
                          {complaint.subject}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5 truncate">
                          {complaint.description}
                        </div>
                      </td>

                      {/* Priority Badge */}
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border ${priorityConfig.color}`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${priorityConfig.dotColor}`} />
                          {priorityConfig.label}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">
                        <div className={`flex items-center gap-2 font-semibold text-sm ${statusConfig.color}`}>
                          <StatusIcon size={16} />
                          {statusConfig.label}
                        </div>
                      </td>

                      {/* SLA Countdown with Progress Bar */}
                      <td className="px-6 py-4">
                        {complaint.status === 'RESOLVED' ? (
                          <div className="flex items-center gap-2 text-green-600">
                            <CheckCircle size={16} />
                            <span className="text-sm font-semibold">Resolved</span>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <Clock size={14} className="text-slate-400" />
                              <span
                                className={`text-sm font-bold ${
                                  slaProgress.percentage <= 20
                                    ? 'text-red-600'
                                    : slaProgress.percentage <= 40
                                    ? 'text-orange-600'
                                    : 'text-slate-700'
                                }`}
                              >
                                {formatTimeRemaining(complaint.hoursRemaining)}
                              </span>
                            </div>
                            {/* Progress Bar */}
                            <div className="w-32 h-2 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className={`h-full ${slaProgress.color} transition-all duration-300 rounded-full`}
                                style={{ width: `${Math.max(slaProgress.percentage, 5)}%` }}
                              />
                            </div>
                          </div>
                        )}
                      </td>

                      {/* Assigned To */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center text-xs font-bold text-indigo-700">
                            {complaint.assignedTo.split(' ').map((n) => n[0]).join('')}
                          </div>
                          <span className="text-sm font-medium text-slate-700">
                            {complaint.assignedTo}
                          </span>
                        </div>
                      </td>

                      {/* Quick Actions */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleQuickAction('assign', complaint.id)}
                            className="p-2 hover:bg-blue-50 rounded-lg transition-colors group"
                            title="Assign"
                          >
                            <User size={16} className="text-slate-400 group-hover:text-blue-600" />
                          </button>
                          <button
                            onClick={() => handleQuickAction('respond', complaint.id)}
                            className="p-2 hover:bg-green-50 rounded-lg transition-colors group"
                            title="Respond"
                          >
                            <Send size={16} className="text-slate-400 group-hover:text-green-600" />
                          </button>
                          <button
                            onClick={() => handleQuickAction('escalate', complaint.id)}
                            className="p-2 hover:bg-red-50 rounded-lg transition-colors group"
                            title="Escalate"
                          >
                            <ArrowUpCircle
                              size={16}
                              className="text-slate-400 group-hover:text-red-600"
                            />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Empty State */}
          {filteredComplaints.length === 0 && (
            <div className="text-center py-12">
              <XCircle className="mx-auto text-slate-300" size={48} />
              <p className="text-slate-500 mt-4 font-medium">No complaints found</p>
              <p className="text-slate-400 text-sm mt-1">Try adjusting your filters</p>
            </div>
          )}
        </div>
      </div>
    </BankAppShell>
  );
};

export default Complaints;
