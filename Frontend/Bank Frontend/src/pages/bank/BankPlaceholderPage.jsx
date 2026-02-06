import BankAppShell from '../../components/layout/BankAppShell';
import SectionHeader from '../../components/common/SectionHeader';

const BankPlaceholderPage = ({ title, description }) => {
  return (
    <BankAppShell>
      <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm">
        <SectionHeader title={title} description={description} />
        <p className="mt-6 text-sm text-slate-500">
          This section is ready for backend integration. Add API wiring and data tables once endpoints are available.
        </p>
      </div>
    </BankAppShell>
  );
};

export default BankPlaceholderPage;
