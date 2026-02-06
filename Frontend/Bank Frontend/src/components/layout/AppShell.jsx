import Sidebar from './Sidebar';

const AppShell = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />
      <div className="lg:pl-72">
        <main className="px-6 py-8 lg:px-10 lg:py-10 max-w-[1400px]">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AppShell;
