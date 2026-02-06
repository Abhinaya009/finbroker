import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, AlertCircle, PlusCircle } from 'lucide-react';
import BankAppShell from '../../components/layout/BankAppShell';
import { useServices } from '../../context/ServicesContext';
import { useAuth } from '../../context/AuthContext';

const SERVICE_TYPES = {
  LOAN: ['Personal Loan', 'Home Loan', 'Auto Loan', 'Education Loan', 'Business Loan'],
  CREDIT_CARD: ['Travel Credit Card', 'Cashback Credit Card', 'Premium Credit Card'],
  INVESTMENT: ['Fixed Deposit', 'Mutual Funds', 'Bonds', 'Wealth Management'],
  INSURANCE: ['Life Insurance', 'Health Insurance', 'Vehicle Insurance'],
  SAVINGS: ['Savings Account', 'Salary Account', 'Senior Citizen Savings'],
};

const AddService = () => {
  const navigate = useNavigate();
  const { categories, createService } = useServices();
  const { bankData } = useAuth();

  const categoryKeys = Object.keys(categories);
  const initialCategory = categoryKeys[0] || 'LOAN';

  const [formData, setFormData] = useState({
    category: initialCategory,
    type: '',
    title: '',
    interestRate: '',
    minCibilScore: '',
    maxCibilScore: '',
    description: '',
    perks: '',
    terms: '',
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');

  const serviceTypes = useMemo(() => SERVICE_TYPES[formData.category] || [], [formData.category]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const handleCategoryChange = (value) => {
    setFormData((prev) => ({
      ...prev,
      category: value,
      type: '',
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.category) newErrors.category = 'Service category is required';
    if (!formData.type) newErrors.type = 'Service type is required';
    if (!formData.title.trim()) newErrors.title = 'Service title is required';
    if (!formData.interestRate || Number(formData.interestRate) <= 0) {
      newErrors.interestRate = 'Interest rate/charges must be greater than 0';
    }
    if (!formData.minCibilScore || Number(formData.minCibilScore) <= 0) {
      newErrors.minCibilScore = 'Minimum CIBIL score is required';
    }
    if (!formData.maxCibilScore || Number(formData.maxCibilScore) <= 0) {
      newErrors.maxCibilScore = 'Maximum CIBIL score is required';
    }
    if (
      formData.minCibilScore &&
      formData.maxCibilScore &&
      Number(formData.minCibilScore) > Number(formData.maxCibilScore)
    ) {
      newErrors.maxCibilScore = 'Maximum score must be greater than minimum score';
    }
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.perks.trim()) newErrors.perks = 'Perks/benefits are required';
    if (!formData.terms.trim()) newErrors.terms = 'Terms & conditions are required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validate()) return;

    const perksList = formData.perks
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    createService({
      serviceName: formData.title,
      category: formData.category,
      serviceType: formData.type,
      interestRate: parseFloat(formData.interestRate),
      tenure: 'N/A',
      adoptionUsers: 0,
      totalCapacity: 1000,
      approvalRate: 0,
      status: 'LIVE',
      description: formData.description,
      features: perksList,
      termsAndConditions: formData.terms,
      eligibility: {
        minAge: 18,
        maxAge: 65,
        minIncome: 0,
        minCreditScore: parseInt(formData.minCibilScore, 10),
        maxCreditScore: parseInt(formData.maxCibilScore, 10),
      },
    });

    setSuccessMessage('Service published successfully and is now visible to users.');
    setTimeout(() => navigate('/services'), 1500);
  };

  return (
    <BankAppShell>
      <div className="space-y-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Add New Service</h1>
          <p className="text-sm text-slate-500">
            Create a financial service to be listed on the platform. Services become visible to users once published by the bank.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Bank Identity</p>
              <p className="text-lg font-semibold text-slate-900">
                {bankData?.bankName || 'Bank User'}
              </p>
              <p className="text-sm text-slate-500">Bank ID: {bankData?.bankId || 'BANK-001'}</p>
            </div>
            <div className="bg-indigo-50 border border-indigo-200 rounded-xl px-4 py-3 text-xs text-indigo-700 font-semibold">
              Admin does not intervene in user–bank interactions. Publishing is bank-owned and auditable.
            </div>
          </div>
        </div>

        {successMessage && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-start gap-3">
            <CheckCircle size={20} className="text-emerald-600 mt-0.5" />
            <p className="text-sm font-semibold text-emerald-700">{successMessage}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Service Classification</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Service Category <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                >
                  {categoryKeys.map((key) => (
                    <option key={key} value={key}>
                      {categories[key]?.label || key}
                    </option>
                  ))}
                </select>
                {errors.category && (
                  <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.category}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Service Type <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => handleChange('type', e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                >
                  <option value="">Select a type</option>
                  {serviceTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {errors.type && (
                  <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.type}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Service Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Service Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => handleChange('title', e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="e.g., Personal Loan - Quick Approval"
                />
                {errors.title && (
                  <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.title}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Interest Rate / Charges <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.interestRate}
                  onChange={(e) => handleChange('interestRate', e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="e.g., 10.5"
                />
                {errors.interestRate && (
                  <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.interestRate}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Minimum CIBIL Score <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  value={formData.minCibilScore}
                  onChange={(e) => handleChange('minCibilScore', e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                {errors.minCibilScore && (
                  <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.minCibilScore}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Maximum CIBIL Score <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  value={formData.maxCibilScore}
                  onChange={(e) => handleChange('maxCibilScore', e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                {errors.maxCibilScore && (
                  <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.maxCibilScore}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Description</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Perks / Benefits <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={4}
                  value={formData.perks}
                  onChange={(e) => handleChange('perks', e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="List perks, one per line"
                />
                {errors.perks && (
                  <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.perks}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Terms & Conditions <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={4}
                  value={formData.terms}
                  onChange={(e) => handleChange('terms', e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Provide terms and conditions"
                />
                {errors.terms && (
                  <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.terms}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={4}
                  value={formData.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Describe the service offering"
                />
                {errors.description && (
                  <p className="text-xs text-red-600 mt-1 flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.description}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
            >
              <PlusCircle size={18} /> Publish Service
            </button>
          </div>
        </form>
      </div>
    </BankAppShell>
  );
};

export default AddService;