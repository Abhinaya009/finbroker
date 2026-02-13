import BankAppShell from './BankAppShell';
import SectionHeader from '../common/SectionHeader';

const DashboardLayout = ({ title, description, action, children }) => {
  return (
    <BankAppShell>
      <div className="space-y-6">
        <SectionHeader title={title} description={description} action={action} />
        {children}
      </div>
    </BankAppShell>
  );
};

export default DashboardLayout;
