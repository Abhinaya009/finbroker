import BankSidebar from './BankSidebar';
import BankTopbar from './BankTopbar';

const BankAppShell = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-50">
      <BankSidebar />
      <div className="lg:pl-72 flex flex-col min-h-screen">
        <BankTopbar />
        <main className="flex-1 px-6 py-8 lg:px-10 lg:py-10 max-w-[1400px]">
          {children}
        </main>
      </div>
    </div>
  );
};

export default BankAppShell;
